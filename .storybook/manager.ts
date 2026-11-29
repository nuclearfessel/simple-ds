import { addons } from 'storybook/manager-api'
import {
  GLOBALS_UPDATED,
  SET_GLOBALS,
  UPDATE_GLOBALS,
} from 'storybook/internal/core-events'
import { docsThemeForSds } from './theme'

const SIDEBAR = {
  showRoots: true,
  collapsedRoots: ['Guidelines', 'Forms', 'Sections'],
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
    return raw.match(/(?:^|[,;])theme:([^,;]+)/)?.[1] ?? null
  } catch {
    return null
  }
}

function resolveSdsTheme(payload?: {
  globals?: Record<string, unknown>
  userGlobals?: Record<string, unknown>
}) {
  const fromGlobals = payload?.globals?.theme
  if (typeof fromGlobals === 'string' && fromGlobals) return fromGlobals
  const fromUser = payload?.userGlobals?.theme
  if (typeof fromUser === 'string' && fromUser) return fromUser
  return null
}

function applyManagerTheme(sdsTheme: string) {
  addons.setConfig({
    theme: docsThemeForSds(sdsTheme),
    sidebar: SIDEBAR,
    toolbar: TOOLBAR,
  })
  document.documentElement.dataset.sdsManagerTheme = sdsTheme
  document.documentElement.style.colorScheme =
    sdsTheme === 'sds-dark' ? 'dark' : 'light'
}

const bootTheme = readThemeFromUrl() || 'sds-light'
applyManagerTheme(bootTheme)

addons.register('simple-ds/manager-theme', () => {
  applyManagerTheme(readThemeFromUrl() || 'sds-light')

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
