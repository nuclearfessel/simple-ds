#!/usr/bin/env node
/**
 * Version publishable packages.
 *
 * Lockstep (default):
 *   npm run release:version -- 0.2.0
 *
 * Independent (tokens and/or react):
 *   npm run release:version -- --tokens 0.2.1 --react 0.3.0
 *   npm run release:version -- --tokens 0.2.1
 *   npm run release:version -- --react 0.3.0
 *
 * When versions diverge, React depends on tokens with a caret range (^tokensVersion).
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '../..')

function parseArgs(argv) {
  const out = { tokens: null, react: null, lockstep: null }
  const args = argv.slice(2)
  for (let i = 0; i < args.length; i++) {
    const a = args[i]
    if (a === '--tokens' || a === '--token') {
      out.tokens = (args[++i] || '').replace(/^v/, '')
    } else if (a === '--react') {
      out.react = (args[++i] || '').replace(/^v/, '')
    } else if (!a.startsWith('-') && !out.lockstep) {
      out.lockstep = a.replace(/^v/, '')
    }
  }
  return out
}

function validSemver(v) {
  return /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(v || '')
}

function writeJson(file, data) {
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`)
}

const parsed = parseArgs(process.argv)
const tokensPath = path.join(root, 'packages/tokens/package.json')
const reactPath = path.join(root, 'packages/react/package.json')
const rootPath = path.join(root, 'package.json')

const tokensPkg = JSON.parse(fs.readFileSync(tokensPath, 'utf8'))
const reactPkg = JSON.parse(fs.readFileSync(reactPath, 'utf8'))
const rootPkg = JSON.parse(fs.readFileSync(rootPath, 'utf8'))

let tokensVersion = tokensPkg.version
let reactVersion = reactPkg.version

if (parsed.lockstep && !parsed.tokens && !parsed.react) {
  if (!validSemver(parsed.lockstep)) {
    console.error(`Invalid semver: ${parsed.lockstep}`)
    process.exit(1)
  }
  tokensVersion = parsed.lockstep
  reactVersion = parsed.lockstep
} else if (parsed.tokens || parsed.react) {
  if (parsed.tokens) {
    if (!validSemver(parsed.tokens)) {
      console.error(`Invalid tokens semver: ${parsed.tokens}`)
      process.exit(1)
    }
    tokensVersion = parsed.tokens
  }
  if (parsed.react) {
    if (!validSemver(parsed.react)) {
      console.error(`Invalid react semver: ${parsed.react}`)
      process.exit(1)
    }
    reactVersion = parsed.react
  }
} else {
  console.error(`Usage:
  npm run release:version -- 0.2.0
  npm run release:version -- --tokens 0.2.1 --react 0.3.0
`)
  process.exit(1)
}

tokensPkg.version = tokensVersion
reactPkg.version = reactVersion

const lockstep = tokensVersion === reactVersion
reactPkg.dependencies = reactPkg.dependencies || {}
reactPkg.dependencies['@nuclearfessel/simple-ds-tokens'] = lockstep
  ? tokensVersion
  : `^${tokensVersion}`

rootPkg.version = reactVersion

writeJson(tokensPath, tokensPkg)
writeJson(reactPath, reactPkg)
writeJson(rootPath, rootPkg)

console.log(`Set @nuclearfessel/simple-ds-tokens@${tokensVersion}`)
console.log(`Set @nuclearfessel/simple-ds@${reactVersion}`)
console.log(
  `React depends on @nuclearfessel/simple-ds-tokens@${reactPkg.dependencies['@nuclearfessel/simple-ds-tokens']}`,
)
console.log(`
Next:
  1. Commit version bump
  2. Prefer tagging the React version for the release workflow: git tag v${reactVersion}
     (If only tokens changed: still tag a release that publishes both workspaces at their package.json versions.)
  3. git push origin master --tags
`)
