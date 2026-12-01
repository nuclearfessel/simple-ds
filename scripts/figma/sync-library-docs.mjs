#!/usr/bin/env node
/**
 * Build Figma in-library docs payload from contracts (+ composition masters).
 *
 * Usage:
 *   node scripts/figma/sync-library-docs.mjs
 *   node scripts/figma/sync-library-docs.mjs --dry-run
 *   node scripts/figma/sync-library-docs.mjs --out .tmp/figma-library-docs.json
 *
 * Apply with Figma Console MCP:
 *   figma_set_description + figma_manage_dev_resources (Storybook links)
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const CONTRACTS_DIR = path.join(ROOT, 'src/contracts')
const STORYBOOK_BASE = 'https://nuclearfessel.github.io/simple-ds'
const DESC_MAX = 1200
const COMPONENTS_FILE_KEY = 'c4gC14LDU788zhrMOZQk35'

const COMPOSITION_MASTERS = [
  // Forms
  { name: 'Form Register', nodeId: '197:19742', kind: 'form' },
  { name: 'Form Log In', nodeId: '197:19740', kind: 'form' },
  { name: 'Form Newsletter', nodeId: '197:19743', kind: 'form' },
  { name: 'Form Contact', nodeId: '197:19741', kind: 'form' },
  { name: 'Form Shipping', nodeId: '197:23153', kind: 'form' },
  { name: 'Form Forgot Password', nodeId: '197:19744', kind: 'form' },
  // Card grids
  { name: 'Card Grid Icon', nodeId: '348:13221', kind: 'card-grid' },
  { name: 'Card Grid Image', nodeId: '348:14431', kind: 'card-grid' },
  { name: 'Card Grid Content List', nodeId: '348:13407', kind: 'card-grid' },
  { name: 'Card Grid Pricing', nodeId: '348:14983', kind: 'card-grid' },
  { name: 'Card Grid Testimonials', nodeId: '348:13347', kind: 'card-grid' },
  { name: 'Card Grid Reviews', nodeId: '348:15213', kind: 'card-grid' },
  // Pages
  { name: 'Page Newsletter', nodeId: '348:15133', kind: 'page' },
  { name: 'Page Accordion', nodeId: '348:13173', kind: 'page' },
  { name: 'Page Product', nodeId: '348:15147', kind: 'page' },
  { name: 'Page Product Results', nodeId: '348:13517', kind: 'page' },
  // Panels
  { name: 'Panel Image Content', nodeId: '348:13474', kind: 'panel' },
  { name: 'Panel Image Content Reverse', nodeId: '348:15101', kind: 'panel' },
  { name: 'Panel Image', nodeId: '348:15098', kind: 'panel' },
  { name: 'Panel Image Double', nodeId: '348:13470', kind: 'panel' },
  // Heroes
  { name: 'Hero Basic', nodeId: '348:15896', kind: 'hero' },
  { name: 'Hero Actions', nodeId: '348:15901', kind: 'hero' },
  { name: 'Hero Newsletter', nodeId: '348:15919', kind: 'hero' },
  { name: 'Hero Form', nodeId: '348:15933', kind: 'hero' },
  { name: 'Hero Image', nodeId: '348:15970', kind: 'hero' },
]

const KIND_BLURB = {
  form: 'Published form composition. Assemble from field + button contracts; do not fork chrome.',
  'card-grid': 'Published card-grid section. Compose from Card and related contracts.',
  page: 'Published page section composition for Recipes / Patterns galleries.',
  panel: 'Published panel section with image + content slots.',
  hero: 'Published hero section composition for landing chrome.',
}

function storyTitleToDocsSlug(title) {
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

function storybookDocsUrl(title) {
  const slug = storyTitleToDocsSlug(title)
  return `${STORYBOOK_BASE}/?path=/docs/${slug}--docs`
}

function bullets(label, items) {
  if (!Array.isArray(items) || !items.length) return ''
  return `${label}\n${items.map((i) => `- ${i}`).join('\n')}`
}

function trimDesc(text, max = DESC_MAX) {
  const t = String(text || '').trim()
  if (t.length <= max) return t
  return `${t.slice(0, max - 1).trimEnd()}…`
}

function descriptionFromDocs(contract) {
  const docs = contract.docs || {}
  const summary = docs.summary || contract.summary || `${contract.name} component.`
  const parts = [
    summary,
    bullets('When to use:', docs.whenToUse),
    bullets('When not to use:', docs.whenNotToUse),
    bullets('Accessibility:', docs.a11y),
  ].filter(Boolean)
  const plain = trimDesc(parts.join('\n\n'))
  const mdParts = [
    summary,
    Array.isArray(docs.whenToUse) && docs.whenToUse.length
      ? `### When to use\n${docs.whenToUse.map((i) => `- ${i}`).join('\n')}`
      : '',
    Array.isArray(docs.whenNotToUse) && docs.whenNotToUse.length
      ? `### When not to use\n${docs.whenNotToUse.map((i) => `- ${i}`).join('\n')}`
      : '',
    Array.isArray(docs.a11y) && docs.a11y.length
      ? `### Accessibility\n${docs.a11y.map((i) => `- ${i}`).join('\n')}`
      : '',
  ].filter(Boolean)
  return {
    description: plain,
    descriptionMarkdown: trimDesc(mdParts.join('\n\n')),
  }
}

function loadContracts() {
  return fs
    .readdirSync(CONTRACTS_DIR)
    .filter((f) => f.endsWith('.contract.json'))
    .map((f) => {
      const file = path.join(CONTRACTS_DIR, f)
      return { file, ...JSON.parse(fs.readFileSync(file, 'utf8')) }
    })
}

function compositionDescription(master) {
  const role = KIND_BLURB[master.kind] || 'Published composition master.'
  const plain = trimDesc(
    [
      `${master.name}.`,
      role,
      'Composition master — see Storybook Patterns/Recipes; compose from catalog components. Local extensions need an exception until contributed upstream.',
    ].join('\n\n'),
  )
  const md = trimDesc(
    [
      `**${master.name}**`,
      '',
      role,
      '',
      'Composition master — see Storybook **Patterns** / **Recipes**; compose from catalog components.',
    ].join('\n'),
  )
  const overviewTitle = master.kind === 'form' ? 'Recipes/Overview' : 'Patterns/Overview'
  return {
    nodeId: master.nodeId,
    name: master.name,
    kind: 'composition',
    description: plain,
    descriptionMarkdown: md,
    storybookTitle: overviewTitle,
    storybookUrl: storybookDocsUrl(overviewTitle),
    storybookLinkName: 'Storybook',
  }
}

function buildPayload() {
  const contracts = loadContracts()
  const contractEntries = []
  for (const c of contracts) {
    const nodeId = c.figma?.nodeId
    if (!nodeId || c.figma?.source === 'code') continue
    const title = c.storybook?.title || `Components/${c.name}`
    const { description, descriptionMarkdown } = descriptionFromDocs(c)
    contractEntries.push({
      nodeId,
      name: c.name,
      figmaName: c.name,
      kind: 'contract',
      fileKey: c.figma?.fileKey || COMPONENTS_FILE_KEY,
      description,
      descriptionMarkdown,
      storybookTitle: title,
      storybookUrl: storybookDocsUrl(title),
      storybookLinkName: 'Storybook',
      contractFile: path.relative(ROOT, c.file).replace(/\\/g, '/'),
    })
  }

  const compositions = COMPOSITION_MASTERS.map(compositionDescription)

  return {
    generatedAt: new Date().toISOString(),
    fileKey: COMPONENTS_FILE_KEY,
    storybookBase: STORYBOOK_BASE,
    counts: {
      contracts: contractEntries.length,
      compositions: compositions.length,
      total: contractEntries.length + compositions.length,
    },
    entries: [...contractEntries, ...compositions],
  }
}

function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const outIdx = args.indexOf('--out')
  const outPath =
    outIdx >= 0
      ? path.resolve(args[outIdx + 1])
      : path.join(ROOT, '.tmp', 'figma-library-docs.json')

  const payload = buildPayload()
  fs.mkdirSync(path.dirname(outPath), { recursive: true })
  fs.writeFileSync(outPath, JSON.stringify(payload, null, 2) + '\n')

  console.log(
    `Library docs payload: ${payload.counts.contracts} contracts + ${payload.counts.compositions} compositions → ${path.relative(ROOT, outPath)}`,
  )
  if (dryRun) {
    for (const e of payload.entries.slice(0, 5)) {
      console.log(`- ${e.name} (${e.nodeId}) → ${e.storybookUrl}`)
      console.log(`  ${e.description.slice(0, 100).replace(/\n/g, ' ')}…`)
    }
    if (payload.entries.length > 5) console.log(`… +${payload.entries.length - 5} more`)
  }
}

main()
