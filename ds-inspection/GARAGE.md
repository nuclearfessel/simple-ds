# GARAGE.md — Simple DS
_Checked in: 2026-12-02 (Mode 1 re-run) · Re-confirm at next inspection_

## Vehicle
- System: **Simple DS**, private design system for Nuclearfessel experiments / product surfaces
- Team: solo designer-developer (Fes) · Consumers: in-repo Storybook + Component Playground; published npm packages
- Age: active 2025–2026 rebuild; contract-first Figma ↔ React
- Reason for service: Full Brad Mode 1 with fat Monitor Copy preflight after CONTRIBUTING + governance hygiene and proven Bridge-connected preflight

## Assets
- Design library: Figma — **Simple DS - Foundations** (`tb6xrgqtemqZobLxnZw1Dd`) + **Simple DS - Components** (`c4gC14LDU788zhrMOZQk35`); variables published from Foundations; Patterns/Recipes compositions in Components
- Code library: React + CSS tokens · repo `simple-ds` · packages `@nuclearfessel/simple-ds` + `@nuclearfessel/simple-ds-tokens` (v0.6.1)
- Docs: Storybook (Components / Patterns / Recipes / Guidelines) · generated `llms.txt` + `simple-ds.json` agent catalog
- Process: GitHub Issues/PRs · Cursor rules **New! / Go! / Check!** · root [`CONTRIBUTING.md`](../CONTRIBUTING.md) · changelog = [GitHub Releases](https://github.com/nuclearfessel/simple-ds/releases) · release via tag + `.github/workflows/release.yml`
- AI surface: Figma Console MCP (Desktop Bridge) · Cursor rules · contracts `docs.*` · `design-system-ops` kit (report-only into Monitor) · inspection preflight

## Evidence access map
| Asset | Access | Verified how |
|---|---|---|
| Design library | **live** (Figma Console MCP / Desktop Bridge) | Foundations + Components connected; Foundations vars **378** / 7 collections (`refreshCache`); Foundations audit **100/100** |
| Code library | **live** (repo open) | `check:contracts` 33; packages + `src/components` |
| Documentation | **live** | `check:docs` catalog + `llms.txt` / `simple-ds.json` |
| Process ephemera | **live** | CONTRIBUTING.md; README Releases-as-changelog; tags through v0.6.1; check/release workflows |
| Preflight pack | **export + live Bridge** | `.tmp/brad-mode1-preflight-2026-12-02.json` — `bridgeConnected: true`, Health **100**, no agent enrichment |

## Known symptoms
- Prior Mode 1 (earlier 2026-12-02): **91/100**; 06/07/10 still recovering from limp CLI preflight + missing CONTRIBUTING
- Console MCP `wcag-color-only` on Notification Alert can false-fire on root fill delta (ignore Status-label workarounds)
- Proud of: contract triad, Check! burn-all, Foundations 100, fat Monitor preflight, CONTRIBUTING path

## Scope & frame
- Stations: **all 10**
- Team-size frame: **solo / small**
- Out of scope: Code Connect full matrix; product-app inventory outside this repo; visual-regression tooling
