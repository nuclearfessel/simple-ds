# Work Order — Simple DS

_Opened: 2026-12-02 (Mode 1 re-run) · From inspection: `ds-inspection/reports/2026-12-02-inspection.md` · Overall: 94/100_

## Priority order

No reds or yellows. Remaining items are green first-moves / habits.

### Immediate (red lights) — none

### Soon (yellow lights) — none

### When you have capacity (green first-moves)

1. **Station 10 — Optional Code Connect** — Map Button + primary fields if design-to-code handoff needs a second bridge beyond contracts + Console MCP. Owner: maintainers. Done when Code Connect covers the top consumer components *or* you explicitly defer as out of scope for solo.
2. **Station 08 — Adoption bumps** — On every `@nuclearfessel/simple-ds*` release, update `src/system/adoption.json` in the same ship. Owner: release owner.
3. **Station 03 / 05 — Keep gates blocking** — Do not weaken `check:interactions` or `check:consumer` on PRs.
4. **Station 03 — Ignore Status-label “fixes”** — Never add Notification Status labels to silence `wcag-color-only`; document as Console MCP false positive when icon + Danger stroke/CTA exist.
5. **Station 01 — Contract-first** — Keep Patterns/Recipes compositions Figma-side under gapPolicy `extend`; no new published masters without a contract.

### Closed this cycle

- ~~Station 07 CONTRIBUTING + Releases changelog~~ **Done**
- ~~Station 06 fat Monitor preflight~~ **Done** (`bridgeConnected: true`)
- ~~Station 10 preflight docs in `ds-inspection/README.md`~~ **Done**

## Suggested sprint shape

| Sprint | Focus | Stations |
|---|---|---|
| Optional | Code Connect spike | 10 |
| Ongoing | adoption.json + CI gates | 05, 08 |
| Next quarterly Mode 1 | ~2026-03-02 | all |

## Close-out

After optional Code Connect (or a deliberate deferral), next deep pass is quarterly Mode 1 — or Mode 2 on any station that drifts.
