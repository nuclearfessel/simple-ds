import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

const theme = create({
  base: 'dark',
  brandTitle: 'Simple DS',
  brandUrl: './?path=/docs/introduction--docs',
  brandImage: './logo-on-dark.svg',
  brandTarget: '_self',

  colorPrimary: '#F5F5F5',
  colorSecondary: '#B3B3B3',

  appBg: '#111111',
  appContentBg: '#1E1E1E',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#2C2C2C',
  appBorderRadius: 8,

  textColor: '#F5F5F5',
  textInverseColor: '#111111',
  textMutedColor: '#757575',

  barTextColor: '#B3B3B3',
  barSelectedColor: '#F5F5F5',
  barHoverColor: '#E6E6E6',
  barBg: '#1E1E1E',

  buttonBg: '#2C2C2C',
  buttonBorder: '#383838',

  inputBg: '#111111',
  inputBorder: '#383838',
  inputTextColor: '#F5F5F5',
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
