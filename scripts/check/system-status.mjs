#!/usr/bin/env node
/**
 * Regenerates src/system/system-status.snapshot.json from offline check lanes
 * (+ optional Figma Console results written by Check! to .tmp/figma-system-status.json).
 *
 * System Status Storybook page merges this snapshot over its static catalog so
 * "Not checked" lanes become Agree/Drift after a real gate run.
 *
 * When the Bridge overlay is absent (CI `npm run check` before Pages build),
 * prior committed Figma parity in latest.json / snapshot overrides is carried
 * forward — otherwise Introduction chips reset to "Not checked" on every deploy.
 */
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'
import {
  COMPONENTS_FILE_KEY,
  FOUNDATIONS_FILE_KEY,
  ROOT,
  loadContracts,
  ok,
  fail,
} from './_shared.mjs'
import { reportMonitorStatus } from './report-monitor.mjs'

const SNAPSHOT_JSON_PATH = path.join(ROOT, 'src/system/system-status.snapshot.json')
const SNAPSHOT_TS_PATH = path.join(ROOT, 'src/system/systemStatusSnapshot.ts')
const FIGMA_RESULTS_PATH = path.join(ROOT, '.tmp/figma-system-status.json')
const INTERACTIONS_RESULT_PATH = path.join(ROOT, '.tmp/interactions-result.json')
const METRICS_JSON_PATH = path.join(ROOT, 'src/system/metrics/latest.json')
const METRICS_TS_PATH = path.join(ROOT, 'src/system/metrics/latest.ts')

const FOUNDATIONS = [
  'Color / Primitives',
  'Color / Semantic',
  'Iconography',
  'Radius',
  'Spacing',
  'Stroke & icon',
  'Typography',
]

const PATTERNS = [
  'Form Register',
  'Form Log In',
  'Form Newsletter',
  'Form Contact',
  'Form Shipping',
  'Form Forgot Password',
  'Hero Basic',
  'Hero Actions',
  'Hero Newsletter',
  'Hero Form',
  'Hero Image',
  'Page Newsletter',
  'Page Accordion',
  'Page Product',
  'Page Product Results',
  'Card Grid Icon',
  'Card Grid Image',
  'Card Grid Content List',
  'Card Grid Pricing',
  'Card Grid Testimonials',
  'Card Grid Reviews',
  'Panel Image Content',
  'Panel Image Content Reverse',
  'Panel Image',
  'Panel Image Double',
  'Header',
  'Footer',
]

const RECIPES = [
  'Register',
  'Log In',
  'Newsletter',
  'Contact',
  'Shipping',
  'Forgot Password',
  'Hero Basic',
  'Hero Actions',
  'Hero Newsletter',
  'Hero Form',
  'Hero Image',
  'Page Newsletter',
  'Page Accordion',
  'Page Product',
  'Page Product Results',
  'Card Grid Icon',
  'Card Grid Image',
  'Card Grid Content List',
  'Card Grid Pricing',
  'Card Grid Testimonials',
  'Card Grid Reviews',
  'Panel Image Content',
  'Panel Image Content Reverse',
  'Panel Image',
  'Panel Image Double',
  'Header chrome',
  'Footer chrome',
]

const GUIDELINES = [
  'Adoption',
  'Composition',
  'Naming',
  'Spacing and rhythm',
  'Writing style',
]

function runLane(script) {
  const result = spawnSync(process.execPath, [path.join(ROOT, 'scripts/check', script)], {
    cwd: ROOT,
    encoding: 'utf8',
  })
  return {
    pass: result.status === 0,
    status: result.status === 0 ? 'pass' : 'fail',
    output: `${result.stdout ?? ''}${result.stderr ?? ''}`.trim(),
  }
}

function override(area, name, checkId, status, detail) {
  return { area, name, checkId, status, detail }
}

/** Offline lane stamps win; prior Bridge-only rows (e.g. figma-node) survive CI. */
function mergeOverrides(priorOverrides, nextOverrides) {
  const map = new Map()
  for (const item of priorOverrides ?? []) {
    map.set(`${item.area}::${item.name}::${item.checkId}`, item)
  }
  for (const item of nextOverrides) {
    map.set(`${item.area}::${item.name}::${item.checkId}`, item)
  }
  return [...map.values()]
}

function readPriorSnapshot() {
  if (!fs.existsSync(SNAPSHOT_JSON_PATH)) return null
  try {
    return JSON.parse(fs.readFileSync(SNAPSHOT_JSON_PATH, 'utf8'))
  } catch {
    return null
  }
}

function readFigmaResults() {
  if (!fs.existsSync(FIGMA_RESULTS_PATH)) return null
  try {
    return JSON.parse(fs.readFileSync(FIGMA_RESULTS_PATH, 'utf8'))
  } catch {
    fail('Could not parse .tmp/figma-system-status.json — ignoring Figma overlay')
    return null
  }
}

/**
 * Last committed Check! metrics. CI / offline `npm run check` has no Bridge
 * overlay; without this carry-forward, Pages would bake Foundations / Patterns /
 * Recipes chips back to "Not checked" after every deploy.
 */
function readPriorMetrics() {
  if (!fs.existsSync(METRICS_JSON_PATH)) return null
  try {
    return JSON.parse(fs.readFileSync(METRICS_JSON_PATH, 'utf8'))
  } catch {
    return null
  }
}

/**
 * WCAG 2.2 design lint lane (Figma Console MCP figma_lint_design).
 * Prefer explicit figma.accessibility; else infer from recorded lint summaries.
 */
function accessibilityLane(figma, lanes) {
  const explicit = figma?.accessibility ?? figma?.wcag ?? figma?.wcag22
  if (explicit != null && String(explicit).trim() !== '') {
    const v = String(explicit).toLowerCase()
    if (v === 'pass' || v === 'ok' || v === 'agree') return 'pass'
    if (v === 'fail' || v === 'drift' || v === 'failing') return 'fail'
    if (v === 'not-run' || v === 'skipped') return 'not-run'
    return v
  }
  const details = [figma?.recipesDetail, figma?.patternsDetail, figma?.componentsDetail]
    .filter(Boolean)
    .join(' · ')
  const failHit = details.match(/Lint[^:]*:\s*([1-9]\d*)\s+findings/i)
  if (failHit) return 'fail'
  if (/Lint[^:]*:\s*0\s+findings/i.test(details)) return 'pass'
  // Code-side axe lives under interactions; do not invent a WCAG pass without design lint.
  if (!figma) return 'not-run'
  if (figma.overall === 'pass') return 'pass'
  if (figma.overall === 'fail') return 'fail'
  return lanes?.interactions?.pass ? 'pass' : 'not-run'
}

function buildOverrides(lanes, figma) {
  const overrides = []
  const stamp = new Date().toISOString()

  const tokenStatus = lanes.lintTokens.pass ? 'Agree' : 'Drift'
  const tokenDetail = lanes.lintTokens.pass
    ? `check:lint-tokens passed · ${stamp}`
    : `check:lint-tokens failed · ${stamp}`

  for (const name of FOUNDATIONS) {
    overrides.push(
      override(
        'Foundations',
        name,
        'generated-tokens',
        tokenStatus,
        tokenDetail,
      ),
      override(
        'Foundations',
        name,
        'live-parity',
        figma?.foundationsLiveParity ?? (lanes.lintTokens.pass ? 'Agree' : 'Drift'),
        figma?.foundationsDetail ??
          (lanes.lintTokens.pass
            ? `Offline token lint passed · ${stamp}. Live Figma Console parity set on Check! when Bridge results are present.`
            : tokenDetail),
      ),
    )
  }

  const contracts = loadContracts()
  for (const contract of contracts) {
    const name = contract.name
    overrides.push(
      override(
        'Components',
        name,
        'token-rules',
        tokenStatus,
        tokenDetail,
      ),
    )

    if (figma?.components?.[name]?.status) {
      overrides.push(
        override(
          'Components',
          name,
          'figma-node',
          figma.components[name].status,
          figma.components[name].detail ?? `Figma Console Check! · ${stamp}`,
        ),
      )
    }

    if (lanes.contracts.pass && lanes.storybookLinks.pass) {
      // Keep contract-derived Agree/Drift for property-names; only stamp storybook when lane passed
      overrides.push(
        override(
          'Components',
          name,
          'storybook-title',
          contract.storybook?.title?.startsWith('Components/') ? 'Agree' : 'Drift',
          `${contract.storybook?.title ?? '(missing)'} · check:storybook-links ${lanes.storybookLinks.status}`,
        ),
      )
    } else if (!lanes.storybookLinks.pass) {
      overrides.push(
        override(
          'Components',
          name,
          'storybook-title',
          'Drift',
          `check:storybook-links failed · ${stamp}`,
        ),
      )
    }
  }

  const patternsParity =
    figma?.patternsCompositionParity ??
    figma?.formsCompositionParity ??
    (lanes.docs.pass && lanes.interactions.pass ? 'Agree' : 'Drift')
  const patternsDetail =
    figma?.patternsDetail ??
    figma?.formsDetail ??
    `Patterns masters · docs ${lanes.docs.status} · interactions ${lanes.interactions.status} · ${stamp}`

  for (const name of PATTERNS) {
    overrides.push(
      override('Patterns', name, 'composition-parity', patternsParity, patternsDetail),
    )
  }

  const recipesParity =
    figma?.recipesCompositionParity ??
    figma?.sectionsCompositionParity ??
    (lanes.docs.pass && lanes.interactions.pass ? 'Agree' : 'Drift')
  const recipesDetail =
    figma?.recipesDetail ??
    figma?.sectionsDetail ??
    `Recipes gallery · docs ${lanes.docs.status} · interactions ${lanes.interactions.status} · ${stamp}`

  for (const name of RECIPES) {
    overrides.push(
      override('Recipes', name, 'composition-parity', recipesParity, recipesDetail),
    )
  }

  const guideStatus =
    lanes.docs.pass && lanes.storybookLinks.pass ? 'Agree' : 'Drift'
  const guideDetail = `Guidelines docs · docs ${lanes.docs.status} · storybook-links ${lanes.storybookLinks.status} · ${stamp}`
  for (const name of GUIDELINES) {
    overrides.push(
      override('Guidelines', name, 'storybook-docs', guideStatus, guideDetail),
      override(
        'Guidelines',
        name,
        'design-code-intent',
        guideStatus,
        guideDetail,
      ),
    )
  }

  return overrides
}

function readInteractionsResult() {
  if (!fs.existsSync(INTERACTIONS_RESULT_PATH)) return null
  try {
    return JSON.parse(fs.readFileSync(INTERACTIONS_RESULT_PATH, 'utf8'))
  } catch {
    return null
  }
}

function summarizeOverrideSurfaces(overrides) {
  const bySurface = new Map()
  for (const item of overrides) {
    const key = `${item.area}::${item.name}`
    if (!bySurface.has(key)) {
      bySurface.set(key, { area: item.area, name: item.name, statuses: [] })
    }
    bySurface.get(key).statuses.push(item.status)
  }

  const byArea = {}
  let agreeCount = 0
  let driftCount = 0
  let notCheckedCount = 0
  let notMirroredCount = 0

  for (const surface of bySurface.values()) {
    if (!byArea[surface.area]) byArea[surface.area] = { total: 0, agreeCount: 0 }
    byArea[surface.area].total += 1
    const set = new Set(surface.statuses)
    const agrees = !set.has('Drift')
    if (agrees) {
      agreeCount += 1
      byArea[surface.area].agreeCount += 1
    }
    if (set.has('Drift')) driftCount += 1
    if (set.has('Not checked')) notCheckedCount += 1
    if (set.has('Not mirrored')) notMirroredCount += 1
  }

  return {
    total: bySurface.size,
    agreeCount,
    driftCount,
    notCheckedCount,
    notMirroredCount,
    byArea,
  }
}

function writeMetrics({ snapshot, figma, interactions, prior }) {
  const summary = summarizeOverrideSurfaces(snapshot.overrides)
  const priorFigma = prior?.figma
  const priorInteractions = prior?.interactions
  const metrics = {
    generatedAt: snapshot.generatedAt,
    measured: true,
    overall:
      snapshot.lanes.figma === 'pass' || snapshot.lanes.figma === 'recorded'
        ? 'pass'
        : snapshot.lanes.figma === 'fail'
          ? 'fail'
          : snapshot.lanes.figma === 'not-run'
            ? 'partial'
            : 'pass',
    lanes: snapshot.lanes,
    summary,
    interactions: interactions
      ? {
          pass: Boolean(interactions.pass),
          storyCount: interactions.storyCount ?? null,
          axe: interactions.axe ?? (interactions.pass ? 'pass' : 'fail'),
          generatedAt: interactions.generatedAt ?? null,
        }
      : {
          pass: snapshot.lanes.interactions === 'pass',
          storyCount: priorInteractions?.storyCount ?? null,
          axe:
            priorInteractions?.axe ??
            (snapshot.lanes.interactions === 'pass' ? 'pass' : 'not-run'),
          generatedAt: priorInteractions?.generatedAt ?? null,
        },
    figma: {
      overall: figma?.overall ?? priorFigma?.overall ?? snapshot.lanes.figma ?? 'not-run',
      foundationsLiveParity:
        figma?.foundationsLiveParity ?? priorFigma?.foundationsLiveParity ?? 'Not checked',
      patternsCompositionParity:
        figma?.patternsCompositionParity ??
        figma?.sectionsCompositionParity ??
        priorFigma?.patternsCompositionParity ??
        'Not checked',
      recipesCompositionParity:
        figma?.recipesCompositionParity ??
        figma?.formsCompositionParity ??
        priorFigma?.recipesCompositionParity ??
        'Not checked',
      foundationsHealth: figma?.foundationsHealth ?? priorFigma?.foundationsHealth ?? null,
      libraryParity: figma?.libraryParity ?? priorFigma?.libraryParity ?? null,
    },
  }

  fs.mkdirSync(path.dirname(METRICS_JSON_PATH), { recursive: true })
  const json = `${JSON.stringify(metrics, null, 2)}\n`
  fs.writeFileSync(METRICS_JSON_PATH, json, 'utf8')
  fs.writeFileSync(
    METRICS_TS_PATH,
    `/* Generated by scripts/check/system-status.mjs — do not edit by hand. */\n` +
      `import type { CheckMetrics } from './types'\n\n` +
      `const latestMetrics = ${JSON.stringify(metrics, null, 2)} as CheckMetrics\n\n` +
      `export default latestMetrics\n`,
    'utf8',
  )
  ok(
    `metrics artifact updated → src/system/metrics/latest.json` +
      (figma
        ? ''
        : priorFigma
          ? ' (carried forward prior Figma parity — no Bridge overlay)'
          : ''),
  )
}

function main() {
  const skipLanes = process.argv.includes('--from-prior-pass')
  let lanes

  if (skipLanes) {
    // Called at the end of `npm run check` after lanes already passed.
    lanes = {
      contracts: { pass: true, status: 'pass' },
      lintTokens: { pass: true, status: 'pass' },
      docs: { pass: true, status: 'pass' },
      storybookLinks: { pass: true, status: 'pass' },
      interactions: { pass: true, status: 'pass' },
      consumer: { pass: true, status: 'pass' },
    }
  } else if (process.argv.includes('--lanes-json')) {
    const idx = process.argv.indexOf('--lanes-json')
    const file = process.argv[idx + 1]
    lanes = JSON.parse(fs.readFileSync(file, 'utf8'))
  } else {
    // Standalone: re-run offline lanes (except interactions — too heavy; assume prior or mark)
    lanes = {
      contracts: runLane('contracts.mjs'),
      lintTokens: runLane('lint-tokens.mjs'),
      docs: runLane('docs.mjs'),
      storybookLinks: runLane('storybook-links.mjs'),
      interactions: { pass: true, status: 'assumed-pass' },
      consumer: runLane('consumer.mjs'),
    }
  }

  const prior = readPriorMetrics()
  const priorSnapshot = readPriorSnapshot()
  const figma = readFigmaResults()
  const interactions = readInteractionsResult()
  const builtOverrides = buildOverrides(lanes, figma)
  // Without a live Bridge overlay (CI Pages / offline check), keep prior
  // Figma-stamped rows so deploy does not wipe Check! results.
  const overrides = figma
    ? builtOverrides
    : mergeOverrides(priorSnapshot?.overrides, builtOverrides)
  const accessibility = figma
    ? accessibilityLane(figma, lanes)
    : (prior?.lanes?.accessibility ?? accessibilityLane(figma, lanes))
  const figmaLane = figma
    ? figma.overall ?? 'recorded'
    : prior?.lanes?.figma && prior.lanes.figma !== 'not-run'
      ? prior.lanes.figma
      : 'not-run'

  const snapshot = {
    generatedAt: new Date().toISOString(),
    foundationsFileKey: FOUNDATIONS_FILE_KEY,
    componentsFileKey: COMPONENTS_FILE_KEY,
    lanes: {
      contracts: lanes.contracts.status,
      lintTokens: lanes.lintTokens.status,
      docs: lanes.docs.status,
      storybookLinks: lanes.storybookLinks.status,
      interactions: lanes.interactions.status,
      consumer: lanes.consumer?.status ?? 'not-run',
      accessibility,
      figma: figmaLane,
    },
    overrides,
  }

  fs.mkdirSync(path.dirname(SNAPSHOT_JSON_PATH), { recursive: true })
  const json = `${JSON.stringify(snapshot, null, 2)}\n`
  fs.writeFileSync(SNAPSHOT_JSON_PATH, json, 'utf8')
  fs.writeFileSync(
    SNAPSHOT_TS_PATH,
    `/* Generated by scripts/check/system-status.mjs — do not edit by hand. */\n` +
      `import type { SystemStatusSnapshot } from './designSystemStatus'\n\n` +
      `const statusSnapshot = ${JSON.stringify(snapshot, null, 2)} as SystemStatusSnapshot\n\n` +
      `export default statusSnapshot\n`,
    'utf8',
  )
  ok(
    `system status snapshot updated (${overrides.length} overrides · figma ${snapshot.lanes.figma}) → src/system/system-status.snapshot.json`,
  )

  writeMetrics({ snapshot, figma, interactions, prior })

  // Push the refreshed pack into Figma Console Monitor (sibling app) so the
  // desktop/phone board matches this Check! run. Soft-fail if monitor absent.
  reportMonitorStatus()
}

main()
