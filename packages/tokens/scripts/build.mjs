#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const pkgRoot = path.resolve(__dirname, '..')
const repoRoot = path.resolve(pkgRoot, '../..')
const dist = path.join(pkgRoot, 'dist')

const tokensCss = path.join(repoRoot, 'src/styles/generated/tokens.css')
const rhythmCss = path.join(repoRoot, 'src/styles/type-rhythm.css')
const tokensTs = path.join(repoRoot, 'src/styles/generated/tokens.ts')

fs.rmSync(dist, { recursive: true, force: true })
fs.mkdirSync(dist, { recursive: true })

const css = [
  '/* @nuclearfessel/simple-ds-tokens — Foundations CSS custom properties */',
  fs.readFileSync(tokensCss, 'utf8'),
  '',
  '/* Line-height rhythm helpers */',
  fs.readFileSync(rhythmCss, 'utf8'),
].join('\n')

fs.writeFileSync(path.join(dist, 'tokens.css'), css)

/** Parse :root / [data-theme] custom properties into name→value maps per selector. */
function parseCustomProperties(cssText) {
  const blocks = []
  const re = /([^{]+)\{([^}]+)\}/g
  let m
  while ((m = re.exec(cssText))) {
    const selector = m[1].trim()
    const body = m[2]
    const vars = {}
    for (const line of body.split(';')) {
      const vm = line.match(/--([a-z0-9-]+)\s*:\s*([^;]+)/i)
      if (vm) vars[vm[1].trim()] = vm[2].trim()
    }
    if (Object.keys(vars).length) blocks.push({ selector, vars })
  }
  return blocks
}

function toScssIdent(name) {
  return `$sds-${name}`
}

function toLessIdent(name) {
  return `@sds-${name}`
}

const blocks = parseCustomProperties(css)
const rootBlock = blocks.find((b) => b.selector === ':root') || blocks[0]
const lightBlock =
  blocks.find((b) => /data-theme\s*=\s*["']?sds-light/.test(b.selector)) || rootBlock
const darkBlock = blocks.find((b) => /data-theme\s*=\s*["']?sds-dark/.test(b.selector))

const scssLines = [
  '// Generated from Foundations CSS — prefer CSS custom properties in new code.',
  '// These SCSS variables mirror :root / light semantic values for build-time use.',
  '',
]
const lessLines = [
  '// Generated from Foundations CSS — prefer CSS custom properties in new code.',
  '',
]

const sourceVars = { ...(rootBlock?.vars || {}), ...(lightBlock?.vars || {}) }
for (const [name, value] of Object.entries(sourceVars).sort(([a], [b]) => a.localeCompare(b))) {
  scssLines.push(`${toScssIdent(name)}: ${value};`)
  lessLines.push(`${toLessIdent(name)}: ${value};`)
}

if (darkBlock) {
  scssLines.push('', '// Dark theme semantic overrides (reference)')
  lessLines.push('', '// Dark theme semantic overrides (reference)')
  for (const [name, value] of Object.entries(darkBlock.vars).sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    if (name.startsWith('background-') || name.startsWith('text-') || name.startsWith('border-') || name.startsWith('icon-')) {
      scssLines.push(`${toScssIdent(`dark-${name}`)}: ${value};`)
      lessLines.push(`${toLessIdent(`dark-${name}`)}: ${value};`)
    }
  }
}

fs.writeFileSync(path.join(dist, 'tokens.scss'), `${scssLines.join('\n')}\n`)
fs.writeFileSync(path.join(dist, 'tokens.less'), `${lessLines.join('\n')}\n`)

let ts = fs.readFileSync(tokensTs, 'utf8')
ts = ts.replace(/^\/\*\*[\s\S]*?\*\/\s*/, '')
const js = `${ts}\nexport default tokens\n`
const dts = `export declare const tokens: Record<string, unknown>
export default tokens
`

fs.writeFileSync(path.join(dist, 'index.js'), js)
fs.writeFileSync(path.join(dist, 'index.d.ts'), dts)

console.log('Built @nuclearfessel/simple-ds-tokens → packages/tokens/dist (css, scss, less, js)')
