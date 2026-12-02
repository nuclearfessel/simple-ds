# Deep inspection (Brad `ds-inspection`)

Episodic grade for the design system — **not** the same as live Monitor System Health or a routine **Check!**.

## Quick path (what was set up)

1. Latest deep pass: full Brad Mode 1 with Monitor Copy preflight on **2026-12-02** (**91/100**). Prior Check!-evidence baseline was 2026-12-01 (88/100).
2. Scores live in [`monitor-summary.json`](./monitor-summary.json).
3. Sync into Figma Console Monitor:

```bash
cd ../figma-console-monitor
npm run sync-inspection -- --ds-root d:\ClaudeLocalExperiments\simple-ds
```

Then refresh the Monitor (or restart `npm start`) so **Last inspection** picks up the summary.

**Preflight sequence:** start Figma Console Monitor → Desktop Bridge connected to Foundations + Components → **Copy preflight** (or live Bridge `GET http://[::1]:9223/monitor` merged with the pack — Bridge often binds **IPv6 `::1`**, so `127.0.0.1` can fail) → run Brad → update summary → `sync-inspection`. Plain `npm run export-inspection-snapshot` without a live Bridge snapshot stays limp (`bridgeConnected: false`); prefer Monitor **Copy preflight**, Bridge HTTP, or `figma_ds_inspection_snapshot`.

## Full Brad pass (next time)

```bash
# In an agent environment (once)
npx skills add bradfrost/skills -g -a cursor
```

1. Open Foundations + Components with Desktop Bridge connected; keep Monitor running.
2. In Monitor: **Copy preflight** (or `npm run export-inspection-snapshot` in the monitor repo).
3. In this repo’s agent chat: run **`/ds-inspection`** with that preflight attached.
4. Update `monitor-summary.json` + reports/work-orders from the skill output.
5. Run `sync-inspection` again (command above).

## Layout

| Path | Purpose |
| --- | --- |
| `monitor-summary.json` | What the Monitor’s Last inspection strip reads |
| `reports/` | Human-readable inspection write-up |
| `work-orders/` | Follow-ups by station |

Cadence default: **90 days** (`cadenceDays` on the summary).
