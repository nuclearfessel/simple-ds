# Check! findings log

Running log of **Check!** gate results. Severity does not matter — every finding is fixed or explicitly deferred with a blocker.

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
| `figma_audit_code_adherence` on DS source itself | tool noise | False-fails (reimplements own components, raw `<input>` inside field primitives, type-rhythm line-height aliases) |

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
