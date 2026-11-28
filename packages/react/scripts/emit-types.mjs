#!/usr/bin/env node
/**
 * Ensure dist/index.d.ts re-exports the generated component types entry.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dist = path.resolve(__dirname, '../dist')

if (!fs.existsSync(dist)) {
  console.error('dist/ missing — run vite build first')
  process.exit(1)
}

const indexDts = path.join(dist, 'index.d.ts')
if (!fs.existsSync(indexDts)) {
  // vite-plugin-dts may emit next to components; create a barrel
  const candidates = ['index.d.ts', 'components/index.d.ts']
  let found = null
  for (const rel of candidates) {
    const p = path.join(dist, rel)
    if (fs.existsSync(p)) {
      found = rel === 'index.d.ts' ? null : `./${rel.replace(/\.d\.ts$/, '.js')}`
      break
    }
  }
  // Walk for any index.d.ts under dist
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (entry.name === 'index.d.ts' && !found) {
        const rel = path.relative(dist, full).replace(/\\/g, '/')
        if (rel !== 'index.d.ts') found = `./${rel.replace(/\.d\.ts$/, '')}`
      }
    }
  }
  walk(dist)

  if (found) {
    fs.writeFileSync(indexDts, `export * from '${found}'\n`)
    console.log(`Wrote dist/index.d.ts → ${found}`)
  } else if (!fs.existsSync(indexDts)) {
    // Fallback: declare module exports matching runtime barrel
    fs.writeFileSync(
      indexDts,
      `export * from './Button/Button'
export * from './IconButton/IconButton'
export * from './ButtonDanger/ButtonDanger'
export * from './InputField/InputField'
export * from './TextareaField/TextareaField'
export * from './SelectField/SelectField'
export * from './CheckboxField/CheckboxField'
export * from './RadioField/RadioField'
export * from './SwitchField/SwitchField'
export * from './Tag/Tag'
export * from './ButtonGroup/ButtonGroup'
export * from './TextLink/TextLink'
`,
    )
    console.log('Wrote fallback dist/index.d.ts')
  }
} else {
  console.log('dist/index.d.ts already present')
}
