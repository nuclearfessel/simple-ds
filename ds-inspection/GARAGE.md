# GARAGE.md — Simple DS
_Checked in: 2026-12-02 · Re-confirm at next inspection_

## Vehicle
- System: **Simple DS**, private design system for Nuclearfessel experiments / product surfaces
- Team: solo designer-developer (Fes) · Consumers: in-repo Storybook + Component Playground; published npm packages
- Age: active 2025–2026 rebuild; contract-first Figma ↔ React
- Reason for service: Full Brad `/ds-inspection` with Monitor Copy preflight after Check! evidence pass scored 88 (orchestration/governance held at 8)

## Assets
- Design library: Figma — **Simple DS - Foundations** (`tb6xrgqtemqZobLxnZw1Dd`) + **Simple DS - Components** (`c4gC14LDU788zhrMOZQk35`); variables published from Foundations; Patterns/Recipes compositions in Components
- Code library: React + CSS tokens · repo `simple-ds` · packages `@nuclearfessel/simple-ds` + `@nuclearfessel/simple-ds-tokens` (v0.6.1)
- Docs: Storybook (Components / Patterns / Recipes / Guidelines) · generated `llms.txt` + `simple-ds.json` agent catalog
- Process: GitHub Issues/PRs · Cursor rules **New! / Go! / Check!** · release via tag + `.github/workflows/release.yml` · no standalone CONTRIBUTING.md / CHANGELOG.md (release path lives in README)
- AI surface: Figma Console MCP (Desktop Bridge) · Cursor rules · contracts `docs.*` · `design-system-ops` kit (report-only into Monitor) · inspection preflight

## Evidence access map
| Asset | Access | Verified how |
|---|---|---|
| Design library | **live** (Figma Console MCP / Desktop Bridge) | `figma_list_open_files` — Foundations + Components connected; Foundations `figma_get_variables` 378 vars / 7 collections; Foundations `figma_audit_design_system_report` **100/100** |
| Code library | **live** (repo open) | `check:contracts` 33; packages/react + packages/tokens; src/components |
| Documentation | **live** (repo Storybook sources + generated catalog) | `check:docs` + `check:storybook-links` pass; `.storybook/static/llms.txt` |
| Process ephemera | **live** (repo + gh) | README release steps; tags v0.6.1…; workflows check/release; **Monitor CLI export** had `bridgeConnected: false` while Console MCP was live — desktop Monitor snapshot idle |
| Preflight pack | **export** | `npm run export-inspection-snapshot` → `.tmp/brad-preflight-2026-12-02.json` (enriched with Console MCP note) |

## Known symptoms
- Prior inspection (2026-12-01, Check!-evidence): overall **88**; stations 06/07 at **8**
- Monitor Needs Figma: upstream-var-missing (addressed in Figma this session — stale Body typography keys rebound)
- Proud of: contract triad, Check! burn-all, Foundations 100, Monitor System Status report

## Scope & frame
- Stations: **all 10** (user requested full Brad with Monitor Copy preflight)
- Team-size frame: **solo / small**
- Out of scope: inventing CONTRIBUTING/CHANGELOG in this pass unless scoring requires the finding only (recommend in work order)
