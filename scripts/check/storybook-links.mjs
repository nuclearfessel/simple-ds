#!/usr/bin/env node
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

function storyCoversValue(exports, src, value) {
  const pascal = pascalCase(value)
  if (exports.includes(pascal)) return true
  // args: { variant: 'subtle' } etc.
  const re = new RegExp(`['"]${value}['"]`)
  return re.test(src)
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

  if (failed === 0) {
    ok(`storybook links/axes covered for ${contracts.length} contracts`)
  } else {
    console.error(`\ncheck:storybook-links failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main()
