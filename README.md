# simple-ds

Design system workspace: Foundations tokens, React components, and Storybook — mapped from the Simple DS Figma libraries.

## Consumer packages

| Package | Registry | Purpose |
| --- | --- | --- |
| [`@nuclearfessel/simple-ds-tokens`](packages/tokens) | npm + GitHub Packages | Foundations CSS / JS / SCSS / LESS for **any** framework |
| [`@nuclearfessel/simple-ds`](packages/react) | npm + GitHub Packages | React components |

```bash
# React apps
npm install @nuclearfessel/simple-ds @nuclearfessel/simple-ds-tokens

# Tokens only (Vue, Svelte, plain CSS, …)
npm install @nuclearfessel/simple-ds-tokens
```

GitHub Packages `.npmrc`:

```ini
@nuclearfessel:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Each tagged release also attaches `.tgz` files on the [Releases](https://github.com/nuclearfessel/simple-ds/releases) page.

Storybook **Get started** (first nav item) has full install snippets.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run storybook` | Local Storybook |
| `npm run build` | Typecheck + Vite app build |
| `npm run build:packages` | Build tokens + React publishable packages |
| `npm run build-storybook` | Static Storybook build |
| `npm run check` | Offline gate: contracts, token lint, docs, storybook axes, interactions |
| `npm run check:figma` | Print local Figma Desktop Bridge lint checklist |
| `npm run check:figma-rest` | Verify contract node ids via Figma REST (`FIGMA_ACCESS_TOKEN`) |
| `npm run release:version -- 0.2.0` | Lockstep version both packages |
| `npm run release:version -- --tokens 0.2.1 --react 0.3.0` | Independent package versions |

## Continuous checks

See [docs/CONTRIBUTING-CHECKS.md](docs/CONTRIBUTING-CHECKS.md).

- **Code:** PR + `master` push (+ manual **Check** workflow dispatch)  
- **Design:** Figma publish → export tokens → PR → local `check:figma`; optional scheduled **Figma contracts** REST job  
- **Release:** tag `v*` → publish both packages to npm + GitHub Packages + Release assets  

Repo secrets: `NPM_TOKEN` (npm publish), `FIGMA_ACCESS_TOKEN` (REST node checks).

## Check lanes

1. **`check:contracts`** — Exports ↔ contracts ↔ props  
2. **`check:lint-tokens`** — Component/pattern CSS uses Foundations vars  
3. **`check:docs`** — Overview / story Figma ids and MDX links  
4. **`check:storybook-links`** — Variant / Disabled / Error stories  
5. **`check:interactions`** — Playwright + a11y on Components stories  

## Local development

```bash
npm install
npm run storybook
```
