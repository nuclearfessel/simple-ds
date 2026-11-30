#!/usr/bin/env node
/**
 * After Check! refreshes System Status, push the pack into the sibling
 * Figma Console Monitor so the desktop (and phone) status board updates.
 *
 * Soft-fails when the monitor repo is missing — Check! still passes.
 */
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { spawnSync } from 'node:child_process'
import { ROOT, ok, fail } from './_shared.mjs'

const require = createRequire(import.meta.url)

function resolveMonitorRoot() {
  const fromEnv = process.env.FIGMA_CONSOLE_MONITOR_ROOT
  if (fromEnv && fs.existsSync(path.join(fromEnv, 'lib', 'sync-system-status.js'))) {
    return path.resolve(fromEnv)
  }
  const sibling = path.resolve(ROOT, '..', 'figma-console-monitor')
  if (fs.existsSync(path.join(sibling, 'lib', 'sync-system-status.js'))) return sibling
  return null
}

export function reportMonitorStatus({ quiet = false } = {}) {
  const monitorRoot = resolveMonitorRoot()
  if (!monitorRoot) {
    if (!quiet) {
      fail(
        'Figma Console Monitor not found beside this repo — skipped status report (set FIGMA_CONSOLE_MONITOR_ROOT to override)',
      )
    }
    return { ok: false, skipped: true, reason: 'monitor-missing' }
  }

  try {
    const syncPath = path.join(monitorRoot, 'lib', 'sync-system-status.js')
    const { sync } = require(syncPath)
    const { summary, outs } = sync({ sdsRoot: ROOT })
    const stampDir = path.join(monitorRoot, '.tmp')
    fs.mkdirSync(stampDir, { recursive: true })
    fs.writeFileSync(
      path.join(stampDir, 'check-report.json'),
      JSON.stringify(
        {
          reportedAt: new Date().toISOString(),
          sdsRoot: ROOT,
          agreeCount: summary.agreeCount,
          total: summary.total,
          driftCount: summary.driftCount,
          outs,
        },
        null,
        2,
      ) + '\n',
      'utf8',
    )
    if (!quiet) {
      ok(
        `reported System Status to Figma Console Monitor (${summary.agreeCount}/${summary.total} agree · ${summary.driftCount} drift)`,
      )
    }
    return { ok: true, summary, outs, monitorRoot }
  } catch (err) {
    const result = spawnSync(
      process.execPath,
      ['scripts/sync-simple-ds-status.mjs'],
      {
        cwd: monitorRoot,
        encoding: 'utf8',
        env: { ...process.env, SIMPLE_DS_ROOT: ROOT },
      },
    )
    if (result.status === 0) {
      if (!quiet) ok('reported System Status to Figma Console Monitor (spawn sync)')
      return { ok: true, spawned: true, monitorRoot, output: result.stdout }
    }
    if (!quiet) {
      fail(
        `Could not report to Figma Console Monitor: ${String(err?.message || err).slice(0, 240)}`,
      )
    }
    return { ok: false, error: String(err?.message || err) }
  }
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href

if (isDirectRun) {
  const result = reportMonitorStatus()
  process.exit(result.ok || result.skipped ? 0 : 1)
}
