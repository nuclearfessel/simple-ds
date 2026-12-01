import { DocsContainer as StorybookDocsContainer } from '@storybook/addon-docs/blocks'
import type { ComponentProps } from 'react'
import { useEffect, useLayoutEffect, useState } from 'react'
import { addons } from 'storybook/preview-api'
import { GLOBALS_UPDATED } from 'storybook/internal/core-events'
import { ComponentDocPage } from '../src/docs/ComponentDocPage'
import { SurfaceStatusBanner } from '../src/docs/SurfaceStatusBanner'
import { BackToTop } from './BackToTop'
import { docsThemeForSds } from './theme'
import { isSdsTheme, readThemePreference, writeThemePreference } from './themePreference'

type DocsContainerProps = ComponentProps<typeof StorybookDocsContainer>

function applyDocsTheme(theme: string) {
  document.documentElement.setAttribute('data-theme', theme)
  writeThemePreference(theme)
}

function readSdsTheme(context: DocsContainerProps['context']) {
  const fromGlobals = context?.globals?.theme
  if (isSdsTheme(fromGlobals)) return fromGlobals

  try {
    const store = (context as { store?: { userGlobals?: { globals?: { theme?: string } } } })
      ?.store
    const fromStore = store?.userGlobals?.globals?.theme
    if (isSdsTheme(fromStore)) return fromStore
  } catch {
    // Store shape varies across Storybook minors.
  }

  return readThemePreference()
}

/**
 * Back to top on Overview pages, top-level docs (Introduction, Get started,
 * System Status), and Guidelines — not on Components, Foundations, Patterns, or
 * Recipes entry pages.
 */
function shouldShowBackToTop(title?: string, storyId?: string) {
  if (title) {
    const parts = title.split('/').filter(Boolean)
    if (parts.length === 1) return true
    if (parts[0] === 'Guidelines') return true
    if (parts[parts.length - 1] === 'Overview') return true
  }

  // Fallback when MDX has no attached CSF story title yet.
  const slug = (storyId || '').replace(/--.*$/, '')
  if (!slug) return false
  if (slug === 'introduction' || slug === 'get-started' || slug === 'system-status') {
    return true
  }
  if (slug.startsWith('guidelines-')) return true
  if (slug.endsWith('-overview')) return true
  return false
}

function docsMetaFromContext(context: DocsContainerProps['context']) {
  let title: string | undefined
  let storyId: string | undefined
  try {
    const story = context?.storyById?.()
    title = story?.title as string | undefined
    storyId = story?.id as string | undefined
  } catch {
    // MDX-only pages can throw when no primary CSF story exists.
  }
  if (!storyId && typeof window !== 'undefined') {
    storyId = new URLSearchParams(window.location.search).get('id') || undefined
  }
  return { title, storyId }
}

/** Project docs shell: theme + Back to top on Overview / doc pages. */
export function DocsContainer(props: DocsContainerProps) {
  const [theme, setTheme] = useState(() => readSdsTheme(props.context))
  const { title, storyId } = docsMetaFromContext(props.context)
  const showBackToTop = shouldShowBackToTop(title, storyId)

  useLayoutEffect(() => {
    setTheme(readSdsTheme(props.context))
  }, [props.context])

  // Layout effect (not paint-after useEffect) so semantic border/fill tokens
  // resolve before the How to explore cards first paint.
  useLayoutEffect(() => {
    applyDocsTheme(theme)
  }, [theme])

  useEffect(() => {
    const channel = addons.getChannel()
    const onGlobalsUpdated = (payload: { globals?: Record<string, unknown> }) => {
      const next = payload.globals?.theme
      if (typeof next === 'string' && next) setTheme(next)
    }
    channel.on(GLOBALS_UPDATED, onGlobalsUpdated)
    return () => {
      channel.off(GLOBALS_UPDATED, onGlobalsUpdated)
    }
  }, [])

  const componentName = componentNameFromTitle(title)
  const { children, ...rest } = props

  return (
    <>
      <StorybookDocsContainer {...rest} theme={docsThemeForSds(theme)}>
        {componentName ? <SurfaceStatusBanner name={componentName} /> : null}
        {componentName ? <ComponentDocPage name={componentName} /> : null}
        {children}
      </StorybookDocsContainer>
      {showBackToTop ? <BackToTop /> : null}
    </>
  )
}

/** Components/* Docs pages (not Overview) get a measured parity banner. */
function componentNameFromTitle(title?: string) {
  if (!title) return null
  const parts = title.split('/').filter(Boolean)
  if (parts[0] !== 'Components' || parts.length < 2) return null
  if (parts[1] === 'Overview') return null
  return parts[1]
}
