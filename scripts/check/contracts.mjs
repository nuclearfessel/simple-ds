#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import {
  CONTRACTS_DIR,
  COMPONENTS_FILE_KEY,
  exportedComponentNames,
  fail,
  loadContracts,
  ok,
  propNamesFromComponentSource,
  readJson,
} from './_shared.mjs'

const BEHAVIORS = new Set([
  'disabled',
  'focus-visible',
  'hover',
  'error',
  'checked',
  'indeterminate',
])

function validateContractShape(contract, file) {
  const errors = []
  if (!contract.name || typeof contract.name !== 'string') {
    errors.push(`${file}: missing name`)
  }
  const figmaSource = contract.figma?.source
  if (figmaSource !== 'figma' && figmaSource !== 'code') {
    errors.push(`${file}: figma.source must be "figma" or "code"`)
  }
  if (!contract.figma?.fileKey) {
    errors.push(`${file}: figma.fileKey required`)
  } else if (figmaSource === 'figma') {
    if (contract.figma.fileKey !== COMPONENTS_FILE_KEY) {
      errors.push(`${file}: unexpected figma.fileKey ${contract.figma.fileKey}`)
    }
    if (!contract.figma.nodeId || !/^\d+:\d+$/.test(contract.figma.nodeId)) {
      errors.push(`${file}: figma.nodeId required for source figma`)
    }
  } else if (figmaSource === 'code' && contract.figma.nodeId) {
    errors.push(`${file}: code-source contracts must omit figma.nodeId`)
  }
  if (!contract.storybook?.title?.startsWith('Components/')) {
    errors.push(`${file}: storybook.title must start with Components/`)
  }
  const tax = contract.taxonomy
  if (tax !== 'atom' && tax !== 'molecule' && tax !== 'organism') {
    errors.push(`${file}: taxonomy must be atom | molecule | organism`)
  }
  if (typeof contract.summary !== 'string' || contract.summary.trim().length < 8) {
    errors.push(`${file}: summary must be a non-empty when-to-use string`)
  }
  if (!Array.isArray(contract.props)) {
    errors.push(`${file}: props must be an array`)
  } else {
    for (const prop of contract.props) {
      if (!prop?.name) errors.push(`${file}: prop missing name`)
      const figma = prop?.bindings?.figma
      if (!figma) errors.push(`${file}: prop ${prop?.name} missing bindings.figma`)
      else if (figma.omit !== true && !figma.pairWith) {
        errors.push(`${file}: prop ${prop?.name} needs pairWith or omit`)
      } else if (figma.omit === true && figma.pairWith) {
        errors.push(`${file}: prop ${prop?.name} cannot set both omit and pairWith`)
      }
      if (prop.values && (!Array.isArray(prop.values) || prop.values.length === 0)) {
        errors.push(`${file}: prop ${prop.name} values must be a non-empty array`)
      }
    }
  }
  if (!Array.isArray(contract.behaviors)) {
    errors.push(`${file}: behaviors must be an array`)
  } else {
    for (const b of contract.behaviors) {
      if (!BEHAVIORS.has(b)) errors.push(`${file}: unknown behavior ${b}`)
    }
  }
  const docs = contract.docs
  if (!docs || typeof docs !== 'object') {
    errors.push(`${file}: docs object required`)
  } else {
    if (typeof docs.summary !== 'string' || docs.summary.trim().length < 12) {
      errors.push(`${file}: docs.summary must be at least 12 characters`)
    }
    for (const key of ['whenToUse', 'whenNotToUse', 'a11y', 'do', 'dont']) {
      if (!Array.isArray(docs[key]) || docs[key].length < 1) {
        errors.push(`${file}: docs.${key} must be a non-empty array`)
      }
    }
    if (!Array.isArray(docs.related)) {
      errors.push(`${file}: docs.related must be an array`)
    }
  }
  return errors
}

function main() {
  let failed = 0
  const schemaPath = path.join(CONTRACTS_DIR, 'schema.json')
  if (!fs.existsSync(schemaPath)) {
    fail('missing src/contracts/schema.json')
    process.exit(1)
  }
  readJson(schemaPath)
  ok('schema.json present')

  const contracts = loadContracts()
  if (contracts.length === 0) {
    fail('no *.contract.json files found')
    process.exit(1)
  }

  const byName = new Map()
  for (const contract of contracts) {
    const base = path.basename(contract.file, '.contract.json')
    for (const err of validateContractShape(contract, path.relative(process.cwd(), contract.file))) {
      fail(err)
      failed++
    }
    if (contract.name !== base) {
      fail(`${base}.contract.json name "${contract.name}" must match filename`)
      failed++
    }
    if (byName.has(contract.name)) {
      fail(`duplicate contract name ${contract.name}`)
      failed++
    }
    byName.set(contract.name, contract)

    const pairTargets = new Map()
    for (const prop of contract.props ?? []) {
      const pair = prop.bindings?.figma?.pairWith
      if (!pair) continue
      if (!pairTargets.has(pair)) pairTargets.set(pair, [])
      pairTargets.get(pair).push(prop.name)
    }
    // State may be shared by disabled + showError; Value Type may be shared historically.
    // Flag only when the same pairWith is used for unrelated axes (variant-like).
    for (const [target, props] of pairTargets) {
      if (props.length > 1 && !['State', 'Value Type'].includes(target)) {
        fail(
          `${contract.name}: pairWith "${target}" used by multiple props (${props.join(', ')})`,
        )
        failed++
      }
    }

    const sourceProps = propNamesFromComponentSource(contract.name)
    if (!sourceProps) {
      fail(`${contract.name}: could not locate ${contract.name}.tsx props type`)
      failed++
      continue
    }
    for (const prop of contract.props) {
      // omit props may be DOM passthrough; still require pairWith props to exist in source
      if (prop.bindings?.figma?.omit === true) continue
      if (!sourceProps.has(prop.name)) {
        fail(`${contract.name}: contract prop "${prop.name}" not found on component props`)
        failed++
      }
    }
  }

  const exported = exportedComponentNames()
  for (const name of exported) {
    if (!byName.has(name)) {
      fail(`exported component ${name} has no contract`)
      failed++
    }
  }
  for (const name of byName.keys()) {
    if (!exported.includes(name)) {
      fail(`contract ${name} is not exported from src/components/index.ts`)
      failed++
    }
  }

  if (failed === 0) {
    ok(`${contracts.length} contracts valid against code exports`)
  } else {
    console.error(`\ncheck:contracts failed with ${failed} issue(s)`)
    process.exit(1)
  }
}

main()
