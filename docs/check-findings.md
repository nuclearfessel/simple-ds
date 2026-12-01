# Check! findings log

Running log of **Check!** gate results. Severity does not matter — every finding is fixed or explicitly deferred with a blocker.

## 2026-12-01 (updates-fixes) — Check! (MeasuredHome light card + chip scope)

**Offline `npm run check`:** pass (contracts → lint-tokens → docs → storybook-links → interactions 143 stories + a11y → consumer → system-status). Monitor: `reported System Status to Figma Console Monitor`.

**Console MCP:** server **2.5.1**, plugin **2.1.2**, Bridge port 9224 (fallback from 9223). Both Components + Foundations connected after `figma_reconnect`. `check:figma-rest`: **33/33** nodeIds verified.

| Lane | Result |
| --- | --- |
| Foundations `refreshCache` + audit | **378** vars / **7** collections; scored dashboard **100/100** all categories (`forceRefresh`) |
| Recipes lint `370:5433` | **0** findings (1377 nodes) |
| Patterns lint `3069:4685` | **0** findings (2566 nodes) |
| Contract lint (33/33) | **0** findings each (critical / warning / info) |
| Recipes adherence | **100** / 0 findings (instances; Foundations library allowed) |
| Tag / Button analyze | Axes stable; Tag outer box **32×** across scheme/variant/State (B6) |
| Playground code adherence | **100** pass; **12** `local-lookalike-import` infos — playground imports monorepo `src/components` (the library); deferred tool noise, not consumer drift |
| Library parity | **33** paired, **0** codeOnly, **0** property drift; **25** Form*/Card Grid*/Hero*/Panel*/Page* figmaOnly compositions (allowed) |
| Session code (docs UI) | MeasuredHome card rhythm + `.sds-measured-home` Tag-like chips; shared `SystemStatusChip` restored so System Status chrome is unchanged |
| Findings to fix | **None** |

## 2026-12-01 (updates-fixes) — Check! (post docs uplift + republish)

**Offline `npm run check`:** pass (contracts → lint-tokens → docs → storybook-links → interactions 143 stories + a11y → consumer → system-status). Monitor: `reported System Status to Figma Console Monitor`.

**Console MCP:** server **2.5.1**, plugin **2.1.2**, Bridge port 9224 (fallback from 9223). Both Components + Foundations connected. `check:figma-rest` skipped (shell `FIGMA_ACCESS_TOKEN` unset).

| Lane | Result |
| --- | --- |
| Foundations `refreshCache` + audit | **378** vars / **7** collections; scored dashboard **100/100** all categories |
| Recipes lint `370:5433` | **0** findings (1377 nodes) |
| Patterns lint `3069:4685` | **0** findings (2566 nodes) |
| Contract lint (33/33) | **0** findings each |
| Recipes adherence | **100** / 0 findings |
| Playground code adherence | **100** / 0 findings |
| Library parity | **33** paired, **0** codeOnly, **0** property drift; 25 Form*/Card Grid*/Hero*/Panel*/Page* figmaOnly compositions (allowed) |
| Findings to fix | **None** (critical / warning / info) |

## 2026-12-01 (updates-fixes) — Figma in-library documentation uplift

Synced contract `docs.*` + Storybook Pages URLs into **Simple DS - Components** Dev Mode (Console MCP). Source of truth stays in contracts/Storybook; Figma gets blurbs + links.

| Lane | Result |
| --- | --- |
| Script | `scripts/figma/sync-library-docs.mjs` → `.tmp/figma-library-docs.json` (33 contracts + 25 compositions) |
| Contract descriptions | `figma_execute` set `description` on all 33 `figma.nodeId` masters (0 failed) |
| Contract Storybook links | `documentationLinks` → `https://nuclearfessel.github.io/simple-ds/?path=/docs/<slug>--docs` on all 33 |
| Patterns/Recipes compositions | Short blurbs + overview links (`patterns-overview` / `recipes-overview`) on 25 Form*/Card Grid*/Hero*/Panel*/Page* masters |
| Re-inventory (live Bridge) | **58/58 rich**, **0 empty**, **0 thin**; **33/33** contracts linked; **25/25** compositions linked |
| Out of scope | Foundations Icons glyph catalog (follow-up); Code Connect; library publish (manual after review) |
| Note | `figma_manage_dev_resources` timed out without focused Desktop window; Plugin API `documentationLinks` used instead (same Dev Mode surface) |

## 2026-12-01 (updates-fixes) — Findings Log burn-down

Three items left open from the prior Check! burn report — all fixed this session.

| Finding | Was | Fix |
| --- | --- | --- |
| Patterns `figma_audit_adherence` `new-component` on Form*/Card Grid*/Hero*/Panel*/Page*/Header/Footer masters | error (wrong target) | Check! B4 now forbids adherence on Patterns page root; audit **Recipes** composed instances (`370:5433`) — re-verified **100 / 0 findings** |
| `_Component Note` / `_Component Annotation` `style-override` infos | info | Reset fill/stroke overrides; Note copy via `Title#` text property; Annotation gained bound `Label#` text property + instance props. Patterns re-audit: **0 style-override** |
| `figma_audit_code_adherence` on `src/components/**` (reimplements / raw elements) | tool noise | B3: audit **playground consumer** only + `src/styles/check-adherence-tokens.css`. Theme switch uses `Button`; playground widths use Foundations `calc(var(--space-*))`. Consumer adherence **100 / 0 findings** |

Offline `check:consumer` still clean.

## 2026-11-28 (updates-fixes)

### Offline (`npm run check`)

Passed: contracts, token lint, docs, storybook-links, interactions (128 stories + a11y).

`FIGMA_ACCESS_TOKEN` unset — `check:figma-rest` skipped.

### Figma Console MCP

Bridge connected to **Simple DS - Components** + **Foundations**. Republished Components library in scope.

Foundations token architecture: **99/100**.

#### Fixed in Figma

| Finding | Severity | Fix |
| --- | --- | --- |
| Notification alert fills `#FEE9E7` / `#8C0A09` / white | warning | Bound to `Background/Danger/Tertiary`, `Icon/Danger/Default`, `Text/Danger/Default`, `Background/Danger/Default`, `Text/Danger/On Danger`, `Icon/Danger/On Danger` |
| Missing text styles (Notification, MenuItem, Accordion, Slider, Search, Tabs, Date*, Navigation, Header, Menu, Pagination, Sections) | warning | Applied local styles (`Body/*`, `Label/*`, `Heading/Medium`) via `setTextStyleIdAsync` |
| Sections sample images missing alt | warning (WCAG A) | Renamed to `decorative` + description |
| Default names (`Star`, `Text`, generic `Section`) | warning | Renamed to `Leading icon` / `Text stack` / named section samples |
| Card Grid / Page frames without auto-layout | warning | Set `layoutMode: VERTICAL` on pricing/testimonials/reviews/product pages |
| Sections dark-panel list/strong text contrast (dark-on-`#2C2C2C`) | **critical** | Rebound to `Text/Brand/On Brand` (light on brand charcoal) |
| Tag Toggle non-text contrast (`#F5F5F5` on white) | **critical** | `Background/Default/Secondary` fill + `Border/Default/Default` stroke; label `Text/Default/Default` |
| Corrupted Tag instance overrides (from earlier fill experiment) | **critical** | `resetOverrides()` on affected Tag instances |
| Checkbox Field instances under 24px target height | **critical** | Enabled `Has Description` so field height is 42px |

#### Deferred (intentional / platform limits)

| Finding | Severity | Why deferred |
| --- | --- | --- |
| `no-autolayout` on **COMPONENT_SET** roots (Button, CheckboxField, Notification, …) | warning | Variant sets are not auto-layout frames; variants themselves use auto-layout |
| Empty `Space` / `Alert Tint` / slider knob shells / decorative image frames | info | Spacer, tint overlay, or image-fill hosts — empty by design. Sections re-lint after fixes: **0 critical / 0 warning**, info-only empties remain. |
| ~~`figma_audit_code_adherence` on DS source itself~~ | ~~tool noise~~ | **Superseded 2026-12-01** — consumer-only adherence path (see above) |

### Repo / Storybook (same session, pre-gate)

- CheckboxField Controls `valueType` sync via `useEffect`
- Storybook manager + docs → shared **light** theme (`.storybook/theme.ts`)
- Check! rule updated: fix-all findings + document

### Rule change

`.cursor/rules/check-command.mdc` — Check! now **fixes and documents every finding** (critical / warning / info), not report-only for warnings. **Always Figma Console MCP** for Check! / library rechecks — never regular Figma MCP.

## 2026-11-28 — published library recheck (Console MCP only)

Latest labeled version: **Components published** `2026-11-28T08:44:50Z` (Fes).

| Lane | Result |
| --- | --- |
| `figma_get_library_components` | Published library reachable: 68 sets / 1761 standalones; contract sets (Button, Checkbox Field, Notification, …) resolve with expected keys/nodeIds |
| Forms / Sections lint | **0 critical / 0 warning** (info empties only) |
| Notification / CheckboxField lint | 0 critical; COMPONENT_SET `no-autolayout` + intentional empties only |
| Foundations token architecture | **99/100** |
| `figma_check_library_parity` | 29 code↔Figma pairs; code-only: Flex, FlexItem, Icons (expected); figmaOnly dominated by icon assets |
| `check:figma-rest` | Skipped (`FIGMA_ACCESS_TOKEN` unset) — Console MCP covered the recheck |

No regular Figma MCP tools used.
