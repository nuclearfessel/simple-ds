import type { AnchorHTMLAttributes, MouseEvent } from 'react'
import { addons } from 'storybook/preview-api'
import { NAVIGATE_URL } from 'storybook/internal/core-events'

/**
 * In-docs link that keeps Storybook manager chrome (sidebar) in sync.
 * Raw `<a href="?path=...">` navigates only the preview iframe.
 */
export function DocsNavLink({
  href = '',
  children,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)
    if (event.defaultPrevented) return
    if (!href || /^(https?:|mailto:|tel:)/i.test(href)) return
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    event.preventDefault()
    addons.getChannel().emit(NAVIGATE_URL, href)
  }

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
