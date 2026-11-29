const STORAGE_KEY = 'simple-ds.storybook.theme'

export const SDS_THEMES = ['sds-light', 'sds-dark'] as const
export type SdsTheme = (typeof SDS_THEMES)[number]

export function isSdsTheme(value: unknown): value is SdsTheme {
  return value === 'sds-light' || value === 'sds-dark'
}

/** Last toolbar theme, or Light when unset / unavailable. */
export function readThemePreference(): SdsTheme {
  if (typeof window === 'undefined') return 'sds-light'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (isSdsTheme(stored)) return stored
  } catch {
    // private mode / blocked storage
  }
  return 'sds-light'
}

export function writeThemePreference(theme: string) {
  if (!isSdsTheme(theme) || typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // private mode / blocked storage
  }
}

/** Keep the logo → Introduction hop on the same SDS theme. */
export function introductionBrandUrl(theme: string) {
  const value = isSdsTheme(theme) ? theme : 'sds-light'
  return `./?path=/docs/introduction--docs&globals=theme:${value}`
}
