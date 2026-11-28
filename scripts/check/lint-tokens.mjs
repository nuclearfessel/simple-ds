#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, fail, ok, walkFiles } from './_shared.mjs'

const TARGET_DIRS = [
  path.join(ROOT, 'src/components'),
  path.join(ROOT, 'src/patterns'),
]

const HEX_RE = /#[0-9A-Fa-f]{3,8}\b/
const PX_COLORISH_RE =
  /(?:color|background|border|outline|fill|stroke)\s*:[^;{]*\b\d+px\b/i
const RAW_PX_RE = /(?<!var\([^)]*)\b\d+(\.\d+)?px\b/
const BANNED_SDS_RE = /--sds-[a-z0-9-]*stroke/i

function main() {
  let failed = 0
  const files = TARGET_DIRS.flatMap((dir) =>
    walkFiles(dir, (_f, name) => name.endsWith('.css')),
  )

  for (const file of files) {
    const rel = path.relative(ROOT, file)
    const src = fs.readFileSync(file, 'utf8')
    const lines = src.split(/\r?\n/)
    lines.forEach((line, i) => {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith('/*') || trimmed.startsWith('*')) return
      if (HEX_RE.test(line) && !line.includes('var(')) {
        fail(`${rel}:${i + 1} hardcoded hex color`)
        failed++
      }
      if (BANNED_SDS_RE.test(line)) {
        fail(`${rel}:${i + 1} banned token ${line.match(BANNED_SDS_RE)?.[0]}`)
        failed++
      }
      // Allow media-query breakpoints; flag other raw px outside token vars
      if (
        RAW_PX_RE.test(line) &&
        !line.includes('var(') &&
        !/@media/.test(line) &&
        !/^\s*(?:transition|animation|box-shadow:\s*none)/.test(trimmed)
      ) {
        if (/\b[1-9]\d*(\.\d+)?px\b/.test(line)) {
          fail(`${rel}:${i + 1} raw px value (use Foundations tokens)`)
          failed++
        }
      }
      if (PX_COLORISH_RE.test(line) && !line.includes('var(')) {
        fail(`${rel}:${i + 1} colorish property uses raw px`)
        failed++
      }
    })
  }

  if (failed === 0) {
    ok(`token lint clean across ${files.length} CSS files`)
  } else {
    console.error(`\ncheck:lint-tokens failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main()
