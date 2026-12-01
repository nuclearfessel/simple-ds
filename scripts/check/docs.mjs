#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import {
  FOUNDATIONS_FILE_KEY,
  ROOT,
  fail,
  findStoryFile,
  loadContracts,
  ok,
  walkFiles,
} from './_shared.mjs'

function collectMdxLinks(src) {
  return [...src.matchAll(/\?path=\/docs\/([a-z0-9-]+)--docs/g)].map((m) => m[1])
}

function storyTitleToDocsSlug(title) {
  // Components/Button -> components-button
  // Guidelines/Spacing and rhythm -> guidelines-spacing-and-rhythm
  return title
    .split('/')
    .map((part) =>
      part
        .toLowerCase()
        .replace(/&/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, ''),
    )
    .join('-')
}

function collectStoryTitles() {
  const titles = new Set()
  const files = walkFiles(path.join(ROOT, 'src'), (_f, name) => name.endsWith('.stories.tsx'))
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8')
    const m = src.match(/title:\s*['"]([^'"]+)['"]/)
    if (m) titles.add(m[1])
  }
  const mdxFiles = walkFiles(path.join(ROOT, 'src'), (_f, name) => name.endsWith('.mdx'))
  for (const file of mdxFiles) {
    const src = fs.readFileSync(file, 'utf8')
    const m = src.match(/title=["']([^"']+)["']/)
    if (m) titles.add(m[1])
  }
  return { titles, files }
}

function loadCatalogEntries() {
  const catalogPath = path.join(ROOT, 'src/docs/generated/catalog.ts')
  if (!fs.existsSync(catalogPath)) return null
  const src = fs.readFileSync(catalogPath, 'utf8')
  const m = src.match(/export const contractCatalog[^=]*=\s*(\[[\s\S]*?\n\])/m)
  if (!m) return null
  try {
    return JSON.parse(m[1])
  } catch {
    return null
  }
}

function main() {
  let failed = 0
  const contracts = loadContracts()
  const overviewPath = path.join(ROOT, 'src/components/Overview.mdx')
  const overview = fs.readFileSync(overviewPath, 'utf8')

  if (!overview.includes('ContractCatalogTable')) {
    fail('Components Overview must render <ContractCatalogTable /> from contracts catalog')
    failed++
  }

  const catalog = loadCatalogEntries()
  if (!catalog) {
    fail('src/docs/generated/catalog.ts missing or unparsable — run npm run docs:catalog')
    failed++
  } else {
    const byName = new Map(catalog.map((e) => [e.name, e]))
    for (const contract of contracts) {
      const entry = byName.get(contract.name)
      if (!entry) {
        fail(`catalog missing contract ${contract.name} — run npm run docs:catalog`)
        failed++
        continue
      }
      if (entry.taxonomy !== contract.taxonomy) {
        fail(`catalog taxonomy drift for ${contract.name}`)
        failed++
      }
      if (entry.summary !== contract.summary) {
        fail(`catalog summary drift for ${contract.name}`)
        failed++
      }
      const expectedNode =
        contract.figma?.source === 'figma' ? contract.figma.nodeId ?? null : null
      if (entry.figmaNodeId !== expectedNode) {
        fail(`catalog figmaNodeId drift for ${contract.name}`)
        failed++
      }
    }
    for (const entry of catalog) {
      if (!contracts.some((c) => c.name === entry.name)) {
        fail(`catalog has unknown name ${entry.name}`)
        failed++
      }
    }
  }

  for (const contract of contracts) {
    const source = contract.figma?.source ?? 'figma'
    const nodeId = contract.figma?.nodeId
    const story = findStoryFile(contract.storybook.title)
    if (!story) {
      fail(`${contract.name}: no story file for ${contract.storybook.title}`)
      failed++
      continue
    }

    if (source === 'code') {
      const mentionsCode =
        /code-only|Composition guide|\bcode\b/i.test(story.src) ||
        overview.includes(contract.name)
      if (!mentionsCode) {
        fail(
          `${contract.name}: code-only contract missing Composition/code mention (${path.relative(ROOT, story.file)})`,
        )
        failed++
      }
      continue
    }

    if (!story.src.includes(nodeId) && !story.src.includes(nodeId.replace(':', '-'))) {
      fail(
        `${contract.name}: story description missing Figma nodeId ${nodeId} (${path.relative(ROOT, story.file)})`,
      )
      failed++
    }
  }

  const { titles } = collectStoryTitles()
  const knownSlugs = new Set([...titles].map(storyTitleToDocsSlug))
  // Also accept Introduction and Guidelines docs from MDX Meta titles
  const mdxFiles = walkFiles(path.join(ROOT, 'src'), (_f, name) => name.endsWith('.mdx'))
  const allLinks = []
  for (const file of mdxFiles) {
    const src = fs.readFileSync(file, 'utf8')
    for (const slug of collectMdxLinks(src)) {
      allLinks.push({ file: path.relative(ROOT, file), slug })
    }
  }

  for (const { file, slug } of allLinks) {
    if (!knownSlugs.has(slug)) {
      // Soft: Patterns/Recipes use roots Patterns/Overview -> patterns-overview
      fail(`${file}: docs link ?path=/docs/${slug}--docs does not match a known story/MDX title`)
      failed++
    }
  }

  const foundationsOverview = fs.readFileSync(
    path.join(ROOT, 'src/foundations/Overview.mdx'),
    'utf8',
  )
  if (!foundationsOverview.includes('tokens.css')) {
    fail('Foundations Overview must reference tokens.css')
    failed++
  }
  if (!foundationsOverview.includes(FOUNDATIONS_FILE_KEY)) {
    fail(`Foundations Overview must reference Foundations file key ${FOUNDATIONS_FILE_KEY}`)
    failed++
  }

  const introduction = fs.readFileSync(path.join(ROOT, 'src/Introduction.mdx'), 'utf8')
  if (!introduction.includes('MeasuredHome')) {
    fail('Introduction must render <MeasuredHome /> from Check! metrics')
    failed++
  }

  const metricsJson = path.join(ROOT, 'src/system/metrics/latest.json')
  const metricsTs = path.join(ROOT, 'src/system/metrics/latest.ts')
  if (!fs.existsSync(metricsJson) || !fs.existsSync(metricsTs)) {
    fail('src/system/metrics/latest.{json,ts} missing — run npm run check:system-status')
    failed++
  } else {
    try {
      const metrics = JSON.parse(fs.readFileSync(metricsJson, 'utf8'))
      if (!metrics.measured || !metrics.generatedAt || !metrics.summary) {
        fail('metrics latest.json missing measured/generatedAt/summary')
        failed++
      }
    } catch {
      fail('metrics latest.json is not valid JSON')
      failed++
    }
  }

  const docsContainer = fs.readFileSync(
    path.join(ROOT, '.storybook/DocsContainer.tsx'),
    'utf8',
  )
  if (!docsContainer.includes('SurfaceStatusBanner')) {
    fail('DocsContainer must render SurfaceStatusBanner on component Docs pages')
    failed++
  }
  if (!docsContainer.includes('ComponentDocPage')) {
    fail('DocsContainer must render ComponentDocPage guidance on component Docs pages')
    failed++
  }

  const contractNames = new Set(contracts.map((c) => c.name))
  for (const contract of contracts) {
    const docs = contract.docs
    if (!docs?.summary || !Array.isArray(docs.whenToUse) || docs.whenToUse.length < 1) {
      fail(`${contract.name}: docs.summary + docs.whenToUse required`)
      failed++
    }
    for (const related of docs?.related ?? []) {
      if (typeof related !== 'string' || !related.trim()) {
        fail(`${contract.name}: docs.related entry must be a non-empty string`)
        failed++
        continue
      }
      if (contractNames.has(related)) continue
      if (titles.has(related)) continue
      const relatedSlug = storyTitleToDocsSlug(related)
      if (knownSlugs.has(relatedSlug)) continue
      fail(
        `${contract.name}: docs.related "${related}" does not match a contract name or Storybook/MDX title`,
      )
      failed++
    }
  }

  const llmsPath = path.join(ROOT, '.storybook/static/llms.txt')
  const staticCatalogPath = path.join(ROOT, '.storybook/static/simple-ds.json')
  const generatedCatalogPath = path.join(ROOT, 'src/docs/generated/catalog.json')
  for (const file of [llmsPath, staticCatalogPath, generatedCatalogPath]) {
    if (!fs.existsSync(file)) {
      fail(`${path.relative(ROOT, file)} missing — run npm run docs:catalog`)
      failed++
    }
  }
  if (fs.existsSync(staticCatalogPath) && fs.existsSync(generatedCatalogPath)) {
    try {
      const staticCatalog = JSON.parse(fs.readFileSync(staticCatalogPath, 'utf8'))
      const generatedCatalog = JSON.parse(fs.readFileSync(generatedCatalogPath, 'utf8'))
      if (staticCatalog.count !== contracts.length || generatedCatalog.count !== contracts.length) {
        fail(
          `agent catalog count drift (static ${staticCatalog.count}, generated ${generatedCatalog.count}, contracts ${contracts.length})`,
        )
        failed++
      }
      const names = new Set((staticCatalog.components ?? []).map((c) => c.name))
      for (const contract of contracts) {
        if (!names.has(contract.name)) {
          fail(`simple-ds.json missing ${contract.name} — run npm run docs:catalog`)
          failed++
        }
      }
    } catch {
      fail('agent catalog JSON is invalid — run npm run docs:catalog')
      failed++
    }
  }
  if (fs.existsSync(llmsPath)) {
    const llms = fs.readFileSync(llmsPath, 'utf8')
    if (!llms.includes('# Simple DS') || !llms.includes('/simple-ds.json')) {
      fail('llms.txt must introduce Simple DS and point at /simple-ds.json')
      failed++
    }
    for (const contract of contracts) {
      if (!llms.includes(`### ${contract.name}`)) {
        fail(`llms.txt missing ### ${contract.name}`)
        failed++
      }
    }
  }

  if (failed === 0) {
    ok(`docs cross-links and Figma ids aligned (${contracts.length} components)`)
  } else {
    console.error(`\ncheck:docs failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main()
