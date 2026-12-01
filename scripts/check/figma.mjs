#!/usr/bin/env node
/**
 * Local / agent companion - does not call Figma from CI.
 * Prints the MCP lint checklist derived from contracts.
 */
import { COMPONENTS_FILE_KEY, loadContracts, ok } from './_shared.mjs'

const contracts = loadContracts()

console.log(`# check:figma - local Figma Console MCP gate
#
# Prerequisites:
# - Figma Desktop open on Simple DS - Components (${COMPONENTS_FILE_KEY})
# - Figma Console MCP / Desktop Bridge connected
#
# Run these tools (agent or manual) — full Check! also requires Foundations
# audit (tb6xrgqtemqZobLxnZw1Dd) + offline npm run check (incl. check:consumer):
# 1. figma_lint_design on Recipes (370:5433) with ["wcag","design-system","layout"]
# 2. figma_lint_design on Patterns (3069:4685) with the same rules
# 3. For each contract node below, lint + adherence as needed
# 4. figma_check_library_parity (componentsDir + contractsDir): any published
#    figmaOnly master that is NOT a Patterns/Recipes composition (Form*, Card Grid*,
#    Hero*, Panel*, Page*) and does NOT start with _/. is a Check! failure —
#    add contract + React + Storybook (do not dismiss as Patterns noise).
#

fileKey: ${COMPONENTS_FILE_KEY}
recipesPage: 370:5433
patternsPage: 3069:4685

components:`)

for (const c of contracts) {
  if (c.figma?.source === 'code') {
    console.log(`  - ${c.name}: code-only  (${c.storybook.title})`)
  } else {
    console.log(`  - ${c.name}: ${c.figma.nodeId}  (${c.storybook.title})`)
  }
}

console.log(`
# Expected: 0 critical WCAG findings on Recipes; Patterns masters use Foundations
# variables + text styles from Simple DS - Foundations.
#
# CI companion (no Desktop Bridge): npm run check:figma-rest
# (needs FIGMA_ACCESS_TOKEN; verifies nodeIds exist via Figma REST API)
`)

ok(`${contracts.length} contract nodeIds listed for local Figma lint`)
process.exit(0)
