# Work Order — Simple DS

_Opened: 2026-12-02 · From inspection: `ds-inspection/reports/2026-12-02-inspection.md` · Overall: 91/100_

## Priority order

Work the reds first (there are none this pass), then yellows, then greens that still have a first move. Close each item before opening the next when possible.

### Immediate (red lights) — none

_No station scored below 8._

### Soon (yellow lights) — none

_All stations green this pass. Hygiene below is still worth scheduling before the next deep inspection._

### When you have capacity (green first-moves)

1. **Station 07 — Paper for release process** — ~~Add root `CONTRIBUTING.md`…~~ **Done 2026-12-02:** root `CONTRIBUTING.md` + README/CONTRIBUTING treat [GitHub Releases](https://github.com/nuclearfessel/simple-ds/releases) as the changelog (no separate `CHANGELOG.md`).
2. **Station 06 — Fat Monitor preflight** — Keep Figma Console Monitor running with Desktop Bridge connected before `export-inspection-snapshot` / Copy preflight so `bridgeConnected` and variable inventories aren’t empty while Console MCP is live. Owner: whoever runs Brad Mode 1. Done when a preflight JSON shows `bridgeConnected: true` without agent enrichment.
3. **Station 10 — Document preflight sequence** — One short note in `ds-inspection/README.md` (or GARAGE): start Monitor → Bridge both libraries → export snapshot → run Brad. Owner: whoever owns ds-inspection. Done when the note is in-repo.
4. **Station 03 / 05 — Keep gates blocking** — Do not weaken `check:interactions` or `check:consumer` on PRs. Owner: CI maintainers. Done when workflows still require them.
5. **Station 08 — Adoption bumps** — When `@nuclearfessel/simple-ds*` versions change, update `src/system/adoption.json` in the same ship. Owner: release owner. Done when version fields match the latest tag.

## Suggested sprint shape

| Sprint | Focus | Stations |
|---|---|---|
| Next ship | CONTRIBUTING + CHANGELOG link | 07 |
| Next Brad run | Monitor Bridge awake for Copy | 06, 10 |
| Ongoing | adoption.json + CI gates | 05, 08 |

## Close-out

When items above are done, re-run Mode 1 (or a focused Mode 2 on stations 06–07) and update `monitor-summary.json` + sync into Figma Console Monitor.
