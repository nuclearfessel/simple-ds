import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const ROOT = path.resolve(__dirname, '../..')
export const CONTRACTS_DIR = path.join(ROOT, 'src/contracts')
export const COMPONENTS_DIR = path.join(ROOT, 'src/components')
export const COMPONENTS_FILE_KEY = 'c4gC14LDU788zhrMOZQk35'
export const FOUNDATIONS_FILE_KEY = 'tb6xrgqtemqZobLxnZw1Dd'

export function fail(message) {
  console.error(`✗ ${message}`)
}

export function ok(message) {
  console.log(`✓ ${message}`)
}

export function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

export function listContractFiles() {
  return fs
    .readdirSync(CONTRACTS_DIR)
    .filter((f) => f.endsWith('.contract.json'))
    .map((f) => path.join(CONTRACTS_DIR, f))
    .sort()
}

export function loadContracts() {
  return listContractFiles().map((file) => {
    const data = readJson(file)
    return { file, ...data }
  })
}

export function walkFiles(dir, predicate, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkFiles(full, predicate, out)
    else if (predicate(full, entry.name)) out.push(full)
  }
  return out
}

export function exportedComponentNames() {
  const index = fs.readFileSync(path.join(COMPONENTS_DIR, 'index.ts'), 'utf8')
  const names = new Set()
  for (const match of index.matchAll(/export\s*\{\s*([A-Za-z0-9_]+)/g)) {
    names.add(match[1])
  }
  return [...names].sort()
}

/** Prop names from the props type block + function parameter destructuring. */
export function propNamesFromComponentSource(componentName) {
  const files = walkFiles(COMPONENTS_DIR, (full, name) => name === `${componentName}.tsx`)
  if (files.length === 0) return null
  const source = fs.readFileSync(files[0], 'utf8')
  const props = new Set()

  const typeMatch = source.match(
    new RegExp(`export\\s+type\\s+${componentName}Props\\s*=\\s*\\{([\\s\\S]*?)\\}`),
  )
  if (typeMatch) {
    for (const line of typeMatch[1].split('\n')) {
      const m = line.match(/^\s*(?:readonly\s+)?['"]?([A-Za-z0-9_-]+)['"]?\??:/)
      if (m) props.add(m[1])
    }
  }

  const fnMatch = source.match(
    new RegExp(`export\\s+function\\s+${componentName}\\s*\\(\\s*\\{([\\s\\S]*?)\\}\\s*(?::|,)`),
  )
  if (fnMatch) {
    for (const part of fnMatch[1].split(',')) {
      const m = part.trim().match(/^['"]?([A-Za-z0-9_-]+)['"]?/)
      if (m) props.add(m[1])
    }
  }

  // Native / intersection attrs referenced in the file
  for (const extra of [
    'className',
    'type',
    'name',
    'id',
    'value',
    'defaultValue',
    'onChange',
    'checked',
    'href',
    'rows',
    'children',
    'options',
    'placeholder',
    'disabled',
  ]) {
    if (new RegExp(`\\b${extra}\\b`).test(source)) props.add(extra)
  }

  return props
}

export function findStoryFile(storyTitle) {
  const files = walkFiles(COMPONENTS_DIR, (_f, name) => name.endsWith('.stories.tsx'))
  for (const file of files) {
    const src = fs.readFileSync(file, 'utf8')
    if (src.includes(`title: '${storyTitle}'`) || src.includes(`title: "${storyTitle}"`)) {
      return { file, src }
    }
  }
  return null
}

export function storyExportNames(src) {
  return [...src.matchAll(/^export const ([A-Za-z0-9_]+)/gm)].map((m) => m[1])
}

export function pascalCase(value) {
  return value
    .split(/[-_\s]/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}
