#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import {
  ROOT,
  fail,
  findStoryFile,
  loadContracts,
  ok,
  pascalCase,
  storyExportNames,
} from './_shared.mjs'

const AXIS_PROPS = new Set(['variant', 'size', 'scheme'])
const PREVIEW_PATH = path.join(ROOT, '.storybook/preview.tsx')

function storyCoversValue(exports, src, value) {
  const pascal = pascalCase(value)
  if (exports.includes(pascal)) return true
  // args: { variant: 'subtle' } etc.
  const re = new RegExp(`['"]${value}['"]`)
  return re.test(src)
}

const ALPHA_SIDEBAR_SECTIONS = ['Components', 'Patterns', 'Recipes']

/**
 * Components / Patterns / Recipes sidebars pin Overview only; remaining titles
 * stay alphabetical via Storybook (hand lists drop new surfaces to the bottom).
 */
function checkAlphaSidebarStorySort() {
  let failed = 0
  if (!fs.existsSync(PREVIEW_PATH)) {
    fail('missing .storybook/preview.tsx (cannot verify storySort)')
    return 1
  }
  const src = fs.readFileSync(PREVIEW_PATH, 'utf8')

  for (const section of ALPHA_SIDEBAR_SECTIONS) {
    const marker = src.match(
      new RegExp(`['"]${section}['"]\\s*,\\s*\\[([\\s\\S]*?)\\]`),
    )
    if (!marker) {
      fail(
        `.storybook/preview.tsx: storySort must list '${section}' followed by an order array (expected ['Overview'] only)`,
      )
      failed++
      continue
    }
    const entries = [...marker[1].matchAll(/['"]([^'"]+)['"]/g)].map((m) => m[1])
    if (entries.length === 1 && entries[0] === 'Overview') {
      ok(`${section} storySort pins Overview only (rest alphabetical)`)
      continue
    }
    if (entries[0] !== 'Overview') {
      fail(
        `.storybook/preview.tsx: ${section} storySort must start with 'Overview' (got ${JSON.stringify(entries)})`,
      )
      failed++
    }
    const extras = entries.filter((e) => e !== 'Overview')
    if (extras.length) {
      fail(
        `.storybook/preview.tsx: ${section} storySort must not hand-list entries (${extras.join(', ')}); pin Overview only so titles stay alphabetical`,
      )
      failed++
    }
    if (!entries.length) {
      fail(
        `.storybook/preview.tsx: ${section} storySort array is empty — expected ['Overview']`,
      )
      failed++
    }
  }
  return failed
}

function main() {
  let failed = 0
  const contracts = loadContracts()

  for (const contract of contracts) {
    const story = findStoryFile(contract.storybook.title)
    if (!story) {
      fail(`${contract.name}: missing stories for ${contract.storybook.title}`)
      failed++
      continue
    }
    const exports = storyExportNames(story.src)
    if (exports.length === 0) {
      fail(`${contract.name}: no exported stories in ${path.relative(ROOT, story.file)}`)
      failed++
      continue
    }

    for (const prop of contract.props) {
      if (!prop.values || !AXIS_PROPS.has(prop.name)) continue
      for (const value of prop.values) {
        if (!storyCoversValue(exports, story.src, value)) {
          fail(
            `${contract.name}: no story covering ${prop.name}=${value} (expected export ${pascalCase(value)} or args value)`,
          )
          failed++
        }
      }
    }

    const behaviors = new Set(contract.behaviors ?? [])
    if (behaviors.has('disabled') && !exports.includes('Disabled')) {
      fail(`${contract.name}: behaviors include disabled but no Disabled story`)
      failed++
    }
    if (behaviors.has('error') && !exports.includes('Error')) {
      fail(`${contract.name}: behaviors include error but no Error story`)
      failed++
    }
  }

  failed += checkAlphaSidebarStorySort()

  if (failed === 0) {
    ok(`storybook links/axes covered for ${contracts.length} contracts`)
  } else {
    console.error(`\ncheck:storybook-links failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main()
