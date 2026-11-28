import { addons } from 'storybook/manager-api'
import { simpleDsTheme } from './theme'

addons.setConfig({
  theme: simpleDsTheme,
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
