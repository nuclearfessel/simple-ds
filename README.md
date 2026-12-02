# Simple DS

<p align="center">
  <img src=".storybook/static/brand-banner.svg" alt="Simple DS - Contracts · Tokens · React · Figma" width="920" />
</p>

<p align="center">
  <a href="https://nuclearfessel.github.io/simple-ds/"><strong>Storybook</strong></a>
  &nbsp;·&nbsp;
  <a href="https://www.npmjs.com/package/@nuclearfessel/simple-ds">npm</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/nuclearfessel/simple-ds/releases">Releases (changelog)</a>
  &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">Contributing</a>
  &nbsp;·&nbsp;
  <a href="https://www.figma.com/design/tb6xrgqtemqZobLxnZw1Dd/Simple-DS---Foundations">Foundations</a>
  &nbsp;·&nbsp;
  <a href="https://www.figma.com/design/c4gC14LDU788zhrMOZQk35/Simple-DS---Components">Components</a>
</p>

<br />

**Simple DS** is a design system with Foundations tokens you can use from any
stack - not only React. The **source of truth** is the component contracts in
`src/contracts/`: each file defines the React API, Storybook title, behaviors,
and Figma bindings that every surface must match. Tokens, React packages, and
Storybook docs are implementations; Figma Foundations and Components are design
surfaces checked against those contracts.

| | |
| --- | --- |
| **Contracts** | Source of truth - `src/contracts/*.contract.json` |
| **Tokens** | `@nuclearfessel/simple-ds-tokens` - CSS / JS / SCSS / LESS |
| **React** | `@nuclearfessel/simple-ds` - components + styles |
| **Storybook** | Docs, controls, accessibility, and visual review |
| **Figma** | Foundations + Components - aligned to contracts |

<p align="center">
  <img src=".storybook/static/logo.svg" alt="Simple DS wordmark" width="220" />
</p>

## Stack

- React and TypeScript, built with Vite
- Storybook for development and documentation
- CSS custom properties generated from Figma Foundations (plus SCSS/LESS mirrors in the tokens package)
- npm workspaces that publish `@nuclearfessel/simple-ds-tokens` and `@nuclearfessel/simple-ds`

## Using Simple DS in a project

### React apps

A React project installs two packages: components and Foundations tokens. React
is a peer dependency - the project brings its own copy.

#### Install

Tagged releases and installable `.tgz` files are on the
[Releases](https://github.com/nuclearfessel/simple-ds/releases) page. You can
install from **npm** or **GitHub Packages** (same package names).

```sh
npm install @nuclearfessel/simple-ds @nuclearfessel/simple-ds-tokens react react-dom
```

For GitHub Packages, add an `.npmrc`:

```ini
@nuclearfessel:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

Then use the same `npm install` commands. To update, bump to a newer version (or
a newer Release artifact) and install again.

#### Import the styles once

```ts
import '@nuclearfessel/simple-ds-tokens/css'
import '@nuclearfessel/simple-ds/styles.css'
```

These are real CSS files, not styles injected by JavaScript, so the project’s
build can emit normal `<link>` tags and paint with tokens before components run.
The tokens stylesheet holds Foundations primitives and semantic roles (light and
dark). The components stylesheet holds every shipped control’s styles.

#### Use the components

```tsx
import { Button, InputField } from '@nuclearfessel/simple-ds'

<div data-theme="sds-light">
  <InputField label="Email" placeholder="you@example.com" />
  <Button label="Continue" />
</div>
```

Every component’s props ship with it, so the editor shows the same props as
Storybook.

#### Themes

The theme is the `data-theme` attribute on a root element (often `<html>` or a
layout wrapper):

| Value | Meaning |
| --- | --- |
| `sds-light` | Light semantic roles |
| `sds-dark` | Dark semantic roles |

Storybook’s theme toolbar sets the same attribute on the preview document.

### Tokens only (any framework)

If the project is not on React - Vue, Svelte, Web Components, plain HTML/CSS  - 
install **only** the tokens package and style your own components:

```sh
npm install @nuclearfessel/simple-ds-tokens
```

```css
@import '@nuclearfessel/simple-ds-tokens/css';

.my-panel {
  color: var(--text-default-default);
  background: var(--background-default);
  border: var(--stroke-border) solid var(--border-default-default);
  border-radius: var(--radius-200);
  padding: var(--space-400);
  font-family: var(--family-sans);
  font-size: var(--scale-03);
  line-height: var(--line-height-normal);
}
```

Also available:

```ts
import { tokens } from '@nuclearfessel/simple-ds-tokens'
```

```scss
@import '@nuclearfessel/simple-ds-tokens/scss';
```

```less
@import '@nuclearfessel/simple-ds-tokens/less';
```

Storybook’s **Get started** page repeats these install paths with more detail.
Foundations docs show the scales and semantic roles.

### Developing Simple DS and a site together

While both are changing, the site can use this repo’s packages from disk instead
of a published version:

1. **Build the packages.** In Simple DS: `npm run build:packages`.
2. **Link or path-install.** In the site:
   `npm install ../simple-ds/packages/react ../simple-ds/packages/tokens`
   (adjust the path), or use npm workspaces / `file:` dependencies.
3. **Use one React.** If Storybook’s React and the site’s React both end up in
   the tree, add `resolve: { dedupe: ['react', 'react-dom'] }` in the site’s
   Vite config.
4. **Rebuild on change.** Re-run `npm run build:packages` after token or
   component edits (or wire a watch later). Reload the site when
   `packages/*/dist` updates.
5. **Switch back** to a published version before deploying the site.

### Releasing a version

1. **Ship the work** on `master` (PR merge / **Go!**). Rebuild packages when
   Foundations or components changed (`npm run build:packages`).
2. **Bump versions** lockstep or independently:
   - Lockstep: `npm run release:version -- 0.2.0`
   - Independent:
     `npm run release:version -- --tokens 0.2.1 --react 0.3.0`  
     When versions diverge, React depends on tokens with a caret range.
3. **Commit** the version bump, then **tag** the React (or lockstep) version:
   `git tag v0.2.0`, and push commits + tag. Never move a tag that’s been
   pushed; release a new version instead.
4. **GitHub Actions** (`.github/workflows/release.yml`) builds packages,
   publishes both to **npm** and **GitHub Packages** (needs `NPM_TOKEN` for
   npmjs), and attaches `.tgz` files to the GitHub Release.
5. **Update consuming sites** to the new version.

While the system is below 1.0, treat breaking consumer changes as a new minor
when you’re on lockstep versions; otherwise bump the package that broke.

**Changelog:** [GitHub Releases](https://github.com/nuclearfessel/simple-ds/releases)
are the source of “what changed” for each tag. This repo does not maintain a
separate root `CHANGELOG.md`.

## Working on this repo

How changes enter the system (New! / Check! / Go!, contract-first): see
[CONTRIBUTING.md](CONTRIBUTING.md). Continuous check detail:
[docs/CONTRIBUTING-CHECKS.md](docs/CONTRIBUTING-CHECKS.md).

```sh
npm install
npm run storybook
```

| Command | Purpose |
| --- | --- |
| `npm run storybook` | Local Storybook |
| `npm run build:packages` | Build tokens + React packages into `packages/*/dist` |
| `npm run check` | Full offline gate: contracts, token lint, docs/catalog, Storybook axes, interactions, consumer playground, System Status |
| `npm run check:consumer` | Component Playground token-only honesty (hardcoded colors / raw px/rem) |
| `npm run check:figma` | Local Figma Desktop Bridge lint checklist |
| `npm run check:figma-rest` | Verify contract node ids via Figma REST (`FIGMA_ACCESS_TOKEN`) |

Repo secrets: `NPM_TOKEN` (npm publish), `FIGMA_ACCESS_TOKEN` (REST node checks).
