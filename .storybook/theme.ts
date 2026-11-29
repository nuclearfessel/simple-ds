import { create } from 'storybook/theming'

const fontBase =
  '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
const fontCode = '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace'

/** Light Storybook chrome (manager sidebar/toolbar + docs). */
export const simpleDsTheme = create({
  base: 'light',
  brandTitle: 'Simple DS',
  // Manager overwrites brandUrl with the active toolbar theme (see manager.ts).
  brandUrl: './?path=/docs/introduction--docs&globals=theme:sds-light',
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

  fontBase,
  fontCode,
})

/** Dark Storybook chrome when SDS toolbar theme is dark. */
export const simpleDsThemeDark = create({
  base: 'dark',
  brandTitle: 'Simple DS',
  // Manager overwrites brandUrl with the active toolbar theme (see manager.ts).
  brandUrl: './?path=/docs/introduction--docs&globals=theme:sds-dark',
  brandImage: './logo-on-dark.svg',
  brandTarget: '_self',

  colorPrimary: '#F5F5F5',
  colorSecondary: '#B3B3B3',

  appBg: '#111111',
  appContentBg: '#1E1E1E',
  appPreviewBg: '#1E1E1E',
  appBorderColor: '#383838',
  appBorderRadius: 8,

  textColor: '#FFFFFF',
  textInverseColor: '#111111',
  textMutedColor: '#B3B3B3',

  barTextColor: '#B3B3B3',
  barSelectedColor: '#FFFFFF',
  barHoverColor: '#F5F5F5',
  barBg: '#1E1E1E',

  buttonBg: '#2C2C2C',
  buttonBorder: '#383838',

  inputBg: '#2C2C2C',
  inputBorder: '#383838',
  inputTextColor: '#FFFFFF',
  inputBorderRadius: 6,

  fontBase,
  fontCode,
})

export function docsThemeForSds(theme: string) {
  return theme === 'sds-dark' ? simpleDsThemeDark : simpleDsTheme
}
