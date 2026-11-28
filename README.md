# simple-ds

Design system components workspace: Foundations tokens, React components, and Storybook docs mapped from the Simple DS Figma libraries.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run storybook` | Local Storybook |
| `npm run build` | Typecheck + Vite app build |
| `npm run build-storybook` | Static Storybook build |
| `npm run check` | Full offline gate: contracts, token lint, docs links, storybook axes, interactions + a11y |
| `npm run check:figma` | Print the local Figma MCP lint checklist (not used in CI) |

### Check lanes

1. **`check:contracts`** — Every exported component has a contract; props and Figma bindings stay coherent.
2. **`check:lint-tokens`** — Component/pattern CSS stays on Foundations `var(--…)` tokens.
3. **`check:docs`** — Overview + story Figma ids and MDX `?path=/docs/…` links resolve.
4. **`check:storybook-links`** — Contracted variants/sizes and Disabled/Error stories exist.
5. **`check:interactions`** — Builds Storybook, visits each Components story (runs `play` functions), and runs axe.

Contracts live in [`src/contracts/`](src/contracts/) and are the hub between Figma, code, and Storybook.

### Figma companion

CI cannot reach the Figma Desktop Bridge. After editing design, with **Simple DS — Components** open and the Console MCP connected:

```bash
npm run check:figma
```

Follow the printed node ids and run `figma_lint_design` (wcag + design-system) on Forms and the listed component sets.
