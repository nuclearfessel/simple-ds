# Continuous checks (code + design)

**Contracts** under `src/contracts/` are the source of truth. Offline and Figma
checks verify that React, Storybook, and Figma still match those contracts.

## Code changes

Every pull request and every push to `master` runs `.github/workflows/check.yml`:

1. App typecheck / build  
2. `npm run check` — contracts (taxonomy + `docs.*`), token lint, docs/catalog (`llms.txt` / `simple-ds.json`), Storybook axes, interactions + a11y, consumer playground gate, System Status metrics

You can also re-run the full gate from the Actions tab (**Check → Run workflow**) after a token export without opening a dummy PR.

## Design changes (Figma)

Update or confirm the matching `src/contracts/*.contract.json` when component
APIs or Figma bindings change. GitHub Actions cannot use the Figma Desktop
Bridge. After you publish Foundations / Components:

1. Export Foundations into `src/styles/generated/` (Figma Console MCP / `tokens.config.json` flow).  
2. Open a PR - offline `check` runs automatically.  
3. With **Simple DS - Components** open and the bridge connected, run:

   ```bash
   npm run check:figma
   ```

   Then run `figma_lint_design` (wcag + design-system + layout) on Recipes (`370:5433`), Patterns (`3069:4685`), and the listed component sets.

4. Optionally trigger **Figma contracts** workflow (REST) to verify contract `nodeId`s still exist in the Components file (requires `FIGMA_ACCESS_TOKEN` repo secret).

## Packages

Consumer packages live under `packages/`:

| Package | Use |
| --- | --- |
| `@nuclearfessel/simple-ds-tokens` | Foundations CSS/JS/SCSS/LESS - any framework |
| `@nuclearfessel/simple-ds` | React components |

After shipping consumer-facing changes: `npm run release:version -- <semver>` (or independent versions - see README), commit, tag `v<semver>`, push the tag. `.github/workflows/release.yml` publishes to **npm** and **GitHub Packages** and attaches tarballs to the GitHub Release.
