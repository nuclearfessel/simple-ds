import { addons } from 'storybook/manager-api'
import {
  GLOBALS_UPDATED,
  SET_GLOBALS,
  UPDATE_GLOBALS,
} from 'storybook/internal/core-events'
import { docsThemeForSds } from './theme'
import {
  introductionBrandUrl,
  isSdsTheme,
  readThemePreference,
  writeThemePreference,
} from './themePreference'

const SIDEBAR = {
  showRoots: true,
  collapsedRoots: ['Guidelines', 'Patterns', 'Recipes'],
} as const

const TOOLBAR = {
  zoom: { hidden: false },
  eject: { hidden: true },
  copy: { hidden: false },
  fullscreen: { hidden: false },
} as const

function readThemeFromUrl(): string | null {
  try {
    const raw = new URLSearchParams(window.location.search).get('globals') || ''
    const value = raw.match(/(?:^|[,;])theme:([^,;]+)/)?.[1] ?? null
    return isSdsTheme(value) ? value : null
  } catch {
    return null
  }
}

function resolveSdsTheme(payload?: {
  globals?: Record<string, unknown>
  userGlobals?: Record<string, unknown>
}) {
  const fromGlobals = payload?.globals?.theme
  if (isSdsTheme(fromGlobals)) return fromGlobals
  const fromUser = payload?.userGlobals?.theme
  if (isSdsTheme(fromUser)) return fromUser
  return null
}

function applyManagerTheme(sdsTheme: string) {
  const theme = isSdsTheme(sdsTheme) ? sdsTheme : 'sds-light'
  const base = docsThemeForSds(theme)
  addons.setConfig({
    theme: {
      ...base,
      // Logo must carry globals — bare Introduction URL drops toolbar theme.
      brandUrl: introductionBrandUrl(theme),
    },
    sidebar: SIDEBAR,
    toolbar: TOOLBAR,
  })
  document.documentElement.dataset.sdsManagerTheme = theme
  document.documentElement.style.colorScheme =
    theme === 'sds-dark' ? 'dark' : 'light'
  writeThemePreference(theme)
}

const bootTheme = readThemeFromUrl() || readThemePreference()
applyManagerTheme(bootTheme)

addons.register('simple-ds/manager-theme', () => {
  applyManagerTheme(readThemeFromUrl() || readThemePreference())

  const channel = addons.getChannel()
  const onGlobals = (payload: {
    globals?: Record<string, unknown>
    userGlobals?: Record<string, unknown>
  }) => {
    const theme = resolveSdsTheme(payload)
    if (!theme) return
    applyManagerTheme(theme)
  }

  channel.on(SET_GLOBALS, onGlobals)
  channel.on(UPDATE_GLOBALS, onGlobals)
  channel.on(GLOBALS_UPDATED, onGlobals)
})
