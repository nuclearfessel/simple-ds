import { DocsContainer as StorybookDocsContainer } from '@storybook/addon-docs/blocks'
import type { ComponentProps } from 'react'
import { useLayoutEffect } from 'react'
import { BackToTop } from './BackToTop'

type DocsContainerProps = ComponentProps<typeof StorybookDocsContainer>

function applyDocsTheme(theme: string) {
  document.documentElement.setAttribute('data-theme', theme)
}

/**
 * Back to top only on Overview pages and top-level / Guidelines docs —
 * not on Components, Foundations, Forms, or Sections entry pages.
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
  if (slug === 'introduction' || slug === 'get-started') return true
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
  const theme = (props.context?.globals?.theme as string) || 'sds-light'
  const { title, storyId } = docsMetaFromContext(props.context)
  const showBackToTop = shouldShowBackToTop(title, storyId)

  // Layout effect (not paint-after useEffect) so semantic border/fill tokens
  // resolve before the How to explore cards first paint.
  useLayoutEffect(() => {
    applyDocsTheme(theme)
  }, [theme])

  return (
    <>
      <StorybookDocsContainer {...props} />
      {showBackToTop ? <BackToTop /> : null}
    </>
  )
}
