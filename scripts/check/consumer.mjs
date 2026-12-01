#!/usr/bin/env node
/**
 * Consumer honesty gate — the Component Playground must compose SDS tokens
 * and `.sds-*` surfaces only (no hardcoded colors / raw px chrome).
 *
 * Run: node scripts/check/consumer.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { ROOT, fail, ok, walkFiles } from './_shared.mjs'

const PLAYGROUND_DIR = path.join(ROOT, 'src/playground')

const HEX_RE = /#[0-9A-Fa-f]{3,8}\b/
const RGB_HSL_RE = /\b(?:rgb|rgba|hsl|hsla)\s*\(/i
const RAW_PX_RE = /(?<!var\([^)]*)\b\d+(\.\d+)?px\b/
const RAW_REM_RE = /\b\d+(\.\d+)?rem\b/
const INLINE_STYLE_COLOR_RE =
  /style=\{\{[^}]*(?:color|background|border|outline|fill|stroke)\s*:\s*['"`](?!var\()/i
const INLINE_STYLE_PX_RE = /style=\{\{[^}]*\b\d+(\.\d+)?px\b/i
const BANNED_SDS_RE = /--sds-[a-z0-9-]*stroke/i

function lintCss(rel, src) {
  let failed = 0
  const lines = src.split(/\r?\n/)
  lines.forEach((line, i) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('/*') || trimmed.startsWith('*')) return
    if (HEX_RE.test(line) && !line.includes('var(')) {
      fail(`${rel}:${i + 1} hardcoded hex color (use Foundations tokens)`)
      failed++
    }
    if (RGB_HSL_RE.test(line) && !line.includes('var(')) {
      fail(`${rel}:${i + 1} hardcoded rgb/hsl color (use Foundations tokens)`)
      failed++
    }
    if (BANNED_SDS_RE.test(line)) {
      fail(`${rel}:${i + 1} banned token ${line.match(BANNED_SDS_RE)?.[0]}`)
      failed++
    }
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
    if (RAW_REM_RE.test(line) && !line.includes('var(')) {
      fail(`${rel}:${i + 1} raw rem value (use Foundations tokens / calc)`)
      failed++
    }
  })
  return failed
}

function lintTsx(rel, src) {
  let failed = 0
  const lines = src.split(/\r?\n/)
  lines.forEach((line, i) => {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('*')) return
    if (HEX_RE.test(line) && !line.includes('var(') && !line.includes('http')) {
      fail(`${rel}:${i + 1} hardcoded hex in playground source`)
      failed++
    }
    if (INLINE_STYLE_COLOR_RE.test(line)) {
      fail(`${rel}:${i + 1} inline color style (use .sds-* / tokens)`)
      failed++
    }
    if (INLINE_STYLE_PX_RE.test(line)) {
      fail(`${rel}:${i + 1} inline px style (use Foundations tokens)`)
      failed++
    }
  })
  return failed
}

function main() {
  if (!fs.existsSync(PLAYGROUND_DIR)) {
    fail('src/playground missing — Component Playground is the proved consumer')
    process.exit(1)
  }

  let failed = 0
  const files = walkFiles(
    PLAYGROUND_DIR,
    (_f, name) => /\.(css|tsx|ts)$/.test(name) && !name.endsWith('.d.ts'),
  )

  for (const file of files) {
    const rel = path.relative(ROOT, file)
    const src = fs.readFileSync(file, 'utf8')
    if (file.endsWith('.css')) failed += lintCss(rel, src)
    else failed += lintTsx(rel, src)
  }

  if (failed === 0) {
    ok(`consumer gate clean across ${files.length} playground file(s)`)
  } else {
    console.error(`\ncheck:consumer failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main()
