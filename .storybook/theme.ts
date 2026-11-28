import { create } from 'storybook/theming'

/** Shared light Storybook chrome (manager + docs). */
export const simpleDsTheme = create({
  base: 'light',
  brandTitle: 'Simple DS',
  brandUrl: './?path=/docs/introduction--docs',
  brandImage: './logo.svg',
  brandTarget: '_self',

  colorPrimary: '#111111',
  colorSecondary: '#757575',

  appBg: '#F5F5F5',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E6E6E6',
  appBorderRadius: 8,

  textColor: '#111111',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#757575',

  barTextColor: '#757575',
  barSelectedColor: '#111111',
  barHoverColor: '#2C2C2C',
  barBg: '#FFFFFF',

  buttonBg: '#F5F5F5',
  buttonBorder: '#D9D9D9',

  inputBg: '#FFFFFF',
  inputBorder: '#D9D9D9',
  inputTextColor: '#111111',
  inputBorderRadius: 6,

  fontBase:
    '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontCode: '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
})
