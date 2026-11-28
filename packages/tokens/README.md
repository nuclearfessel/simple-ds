# @nuclearfessel/simple-ds-tokens

<p>
  <img src="../../.storybook/static/mark.svg" alt="Simple DS" width="40" height="40" />
</p>

Foundations design tokens for **Simple DS** — CSS custom properties and a JS object — usable from **any** framework (React, Vue, Svelte, plain HTML/CSS).

## Install

```bash
npm install @nuclearfessel/simple-ds-tokens
```

GitHub Packages (optional):

```ini
# .npmrc
@nuclearfessel:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

## CSS variables

```css
@import '@nuclearfessel/simple-ds-tokens/css';

.my-card {
  color: var(--text-default-default);
  background: var(--background-default-default);
  padding: var(--space-400);
  border-radius: var(--radius-200);
}
```

Theme modes use:

```html
<html data-theme="sds-light">
<!-- or data-theme="sds-dark" -->
```

## JavaScript

```js
import { tokens } from '@nuclearfessel/simple-ds-tokens'

console.log(tokens.Gray['500'])
```

## SCSS / LESS

```scss
@import '@nuclearfessel/simple-ds-tokens/scss';
.panel { color: $sds-text-default-default; }
```

```less
@import '@nuclearfessel/simple-ds-tokens/less';
.panel { color: @sds-text-default-default; }
```
