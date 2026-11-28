import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

const theme = create({
  base: 'light',
  brandTitle: 'Simple DS',
  brandUrl: './?path=/docs/get-started--docs',
  brandImage: './logo.svg',
  brandTarget: '_self',

  colorPrimary: '#111111',
  colorSecondary: '#444444',

  appBg: '#F5F5F5',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E6E6E6',
  appBorderRadius: 8,

  textColor: '#1E1E1E',
  textInverseColor: '#F5F5F5',
  textMutedColor: '#757575',

  barTextColor: '#444444',
  barSelectedColor: '#111111',
  barHoverColor: '#2C2C2C',
  barBg: '#FFFFFF',

  inputBg: '#FFFFFF',
  inputBorder: '#D9D9D9',
  inputTextColor: '#1E1E1E',
  inputBorderRadius: 6,

  fontBase:
    '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontCode: '"Roboto Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
})

addons.setConfig({
  theme,
  sidebar: {
    showRoots: true,
    collapsedRoots: ['Guidelines', 'Forms', 'Sections'],
  },
  toolbar: {
    zoom: { hidden: false },
    eject: { hidden: true },
    copy: { hidden: false },
    fullscreen: { hidden: false },
  },
})
