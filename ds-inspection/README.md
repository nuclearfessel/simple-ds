# Deep inspection (Brad `ds-inspection`)

Episodic grade for the design system — **not** the same as live Monitor System Health or a routine **Check!**.

## Quick path (what was set up)

1. Evidence came from a full **Check!** (offline lanes + Figma Console MCP) on **2026-12-01**.
2. Scores live in [`monitor-summary.json`](./monitor-summary.json).
3. Sync into Figma Console Monitor:

```bash
cd ../figma-console-monitor
npm run sync-inspection -- --ds-root d:\ClaudeLocalExperiments\simple-ds
```

Then refresh the Monitor (or restart `npm start`) so **Last inspection** picks up the summary.

## Full Brad pass (next time)

```bash
# In an agent environment (once)
npx skills add bradfrost/skills -g -a cursor
```

1. Open Foundations + Components with Desktop Bridge connected.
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
