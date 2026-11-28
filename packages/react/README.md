# @nuclearfessel/simple-ds

<p>
  <img src="../../.storybook/static/mark.svg" alt="Simple DS" width="40" height="40" />
</p>

React components for **Simple DS**. Styles are driven by Foundations tokens from `@nuclearfessel/simple-ds-tokens`.

## Install

```bash
npm install @nuclearfessel/simple-ds @nuclearfessel/simple-ds-tokens
```

## Usage

```tsx
import '@nuclearfessel/simple-ds-tokens/css'
import '@nuclearfessel/simple-ds/styles.css'
import { Button, InputField } from '@nuclearfessel/simple-ds'

export function Example() {
  return (
    <div data-theme="sds-light">
      <InputField label="Email" placeholder="you@example.com" />
      <Button label="Continue" />
    </div>
  )
}
```

For GitHub Packages auth and framework-agnostic tokens, see the Storybook **Get started** page.
