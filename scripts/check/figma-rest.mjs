#!/usr/bin/env node
/**
 * CI-friendly Figma check: confirm each contract nodeId exists in the Components file.
 * Requires FIGMA_ACCESS_TOKEN (Figma personal access token with file read access).
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { fail, loadContracts, ok, COMPONENTS_FILE_KEY } from './_shared.mjs'

function tokenFromCursorMcp() {
  try {
    const mcpPath = path.join(os.homedir(), '.cursor', 'mcp.json')
    const raw = JSON.parse(fs.readFileSync(mcpPath, 'utf8'))
    const servers = raw.mcpServers || {}
    return (
      servers['figma-console']?.env?.FIGMA_ACCESS_TOKEN ||
      servers.figma?.env?.FIGMA_ACCESS_TOKEN ||
      servers.figma?.env?.FIGMA_API_KEY ||
      null
    )
  } catch {
    return null
  }
}

const token = process.env.FIGMA_ACCESS_TOKEN || tokenFromCursorMcp()

if (!token) {
  console.warn(
    'FIGMA_ACCESS_TOKEN not set - skipping live Figma REST verification.\n' +
      'Add a repo secret to enable this job. Full lint remains: npm run check:figma (Desktop Bridge).',
  )
  process.exit(0)
}

const contracts = loadContracts()
const figmaBacked = contracts.filter((c) => c.figma?.source !== 'code' && c.figma?.nodeId)
const codeOnly = contracts.filter((c) => c.figma?.source === 'code')
for (const c of codeOnly) {
  ok(`${c.name}: code-source (skip REST node check)`)
}

if (figmaBacked.length === 0) {
  ok('No Figma-backed contracts to verify')
  process.exit(0)
}

const ids = [...new Set(figmaBacked.map((c) => c.figma.nodeId))]
const idsParam = ids.join(',')

const url = `https://api.figma.com/v1/files/${COMPONENTS_FILE_KEY}/nodes?ids=${encodeURIComponent(idsParam)}`

const res = await fetch(url, {
  headers: { 'X-Figma-Token': token },
})

if (!res.ok) {
  const body = await res.text()
  fail(`Figma REST ${res.status}: ${body.slice(0, 400)}`)
  process.exit(1)
}

const data = await res.json()
let failed = 0

for (const contract of figmaBacked) {
  const nodeId = contract.figma.nodeId
  const entry = data.nodes?.[nodeId]
  if (!entry || entry.err || !entry.document) {
    fail(`${contract.name}: node ${nodeId} missing or errored in Figma (${entry?.err || 'no document'})`)
    failed++
  } else {
    ok(`${contract.name}: ${nodeId} → ${entry.document.name}`)
  }
}

if (failed) {
  console.error(`\nfigma-rest failed with ${failed} issue(s)`)
  process.exit(1)
}

ok(`Verified ${figmaBacked.length} Figma-backed contract nodes in file ${COMPONENTS_FILE_KEY}`)
