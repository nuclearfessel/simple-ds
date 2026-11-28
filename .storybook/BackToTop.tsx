import { useEffect, useId } from 'react'

const STYLE_ID = 'sds-back-to-top-style'
const BUTTON_ID = 'sds-back-to-top'
const OWNER_COUNT_KEY = 'sdsBackToTopOwners'

function bumpOwnerCount(parentDoc: Document, delta: number) {
  const current = Number(parentDoc.documentElement.dataset[OWNER_COUNT_KEY] || '0')
  const next = Math.max(0, current + delta)
  parentDoc.documentElement.dataset[OWNER_COUNT_KEY] = String(next)
  return next
}

function readToken(name: string, fallback: string) {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

function getParentScrollRoots(): HTMLElement[] {
  const roots: HTMLElement[] = []
  try {
    const parentDoc = window.parent?.document
    if (!parentDoc || parentDoc === document) return roots
    const wrap = parentDoc.querySelector<HTMLElement>('#storybook-preview-wrapper')
    if (wrap) roots.push(wrap)
    if (parentDoc.scrollingElement instanceof HTMLElement) {
      roots.push(parentDoc.scrollingElement)
    }
  } catch {
    // Cross-origin or missing parent: fall back to iframe scroll only.
  }
  return roots
}

function getScrollTop() {
  let top = Math.max(
    window.scrollY || 0,
    document.documentElement.scrollTop || 0,
    document.body?.scrollTop || 0,
  )
  for (const root of getParentScrollRoots()) {
    top = Math.max(top, root.scrollTop || 0)
  }
  return top
}

function scrollToTop() {
  const behavior: ScrollBehavior = 'smooth'
  window.scrollTo({ top: 0, behavior })
  document.documentElement.scrollTo?.({ top: 0, behavior })
  document.body?.scrollTo?.({ top: 0, behavior })
  for (const root of getParentScrollRoots()) {
    root.scrollTo({ top: 0, behavior })
  }
}

function ensureStyle(parentDoc: Document) {
  if (parentDoc.getElementById(STYLE_ID)) return

  const space100 = readToken('--space-100', '4px')
  const space200 = readToken('--space-200', '8px')
  const space400 = readToken('--space-400', '16px')
  const space600 = readToken('--space-600', '24px')
  const space800 = readToken('--space-800', '32px')
  const radius200 = readToken('--radius-200', '8px')
  const familySans = readToken('--family-sans', 'Inter, system-ui, sans-serif')
  const scale02 = readToken('--scale-02', '14px')

  const style = parentDoc.createElement('style')
  style.id = STYLE_ID
  style.textContent = `
    #${BUTTON_ID} {
      position: fixed;
      right: ${space600};
      bottom: ${space600};
      z-index: 2147483000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: ${space200};
      min-height: ${space800};
      padding: 0 ${space400};
      border: 1px solid #2c2c2c;
      border-radius: ${radius200};
      background: #111111;
      color: #f5f5f5;
      font-family: ${familySans};
      font-size: ${scale02};
      font-weight: 500;
      letter-spacing: -0.01em;
      line-height: 1;
      box-shadow: 0 ${space200} ${space600} rgba(17, 17, 17, 0.28);
      cursor: pointer;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(${space200});
      transition:
        opacity 160ms ease,
        transform 160ms ease,
        visibility 160ms ease,
        background-color 140ms ease,
        border-color 140ms ease;
    }

    #${BUTTON_ID}[data-visible='true'] {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0);
    }

    #${BUTTON_ID}:hover {
      background: #2c2c2c;
      border-color: #383838;
    }

    #${BUTTON_ID}:active {
      background: #1e1e1e;
    }

    #${BUTTON_ID}:focus-visible {
      outline: 2px solid #f5f5f5;
      outline-offset: ${space100};
    }

    #${BUTTON_ID} svg {
      width: ${space400};
      height: ${space400};
      flex-shrink: 0;
    }
  `
  parentDoc.head.appendChild(style)
}

function ensureButton(parentDoc: Document) {
  let button = parentDoc.getElementById(BUTTON_ID) as HTMLButtonElement | null
  if (button) return button

  ensureStyle(parentDoc)

  button = parentDoc.createElement('button')
  button.id = BUTTON_ID
  button.type = 'button'
  button.setAttribute('aria-label', 'Back to top')
  button.dataset.visible = 'false'
  button.innerHTML = `
    <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M8 3.2 3.6 7.6l1.1 1.1L7.2 6.2V13h1.6V6.2l2.5 2.5 1.1-1.1L8 3.2Z"/>
    </svg>
    <span>Back to top</span>
  `
  button.addEventListener('click', (event) => {
    event.preventDefault()
    scrollToTop()
  })
  parentDoc.body.appendChild(button)
  return button
}

/**
 * Docs/content pages scroll inside Storybook's preview wrapper (parent frame).
 * Mount a single fixed control there so it stays in the visible viewport.
 */
export function BackToTop() {
  const ownerId = useId()

  useEffect(() => {
    let button: HTMLButtonElement | null = null
    let parentDoc: Document | null = null
    const scrollTargets: Array<HTMLElement | Window> = [window]

    try {
      parentDoc = window.parent?.document ?? document
    } catch {
      parentDoc = document
    }

    bumpOwnerCount(parentDoc, 1)
    button = ensureButton(parentDoc)
    button.dataset.lastOwner = ownerId

    for (const root of getParentScrollRoots()) {
      scrollTargets.push(root)
    }

    const sync = () => {
      if (!button) return
      button.dataset.visible = getScrollTop() > 0 ? 'true' : 'false'
    }

    sync()
    for (const target of scrollTargets) {
      target.addEventListener('scroll', sync, { passive: true })
    }
    window.parent?.addEventListener?.('resize', sync)
    window.addEventListener('resize', sync)

    return () => {
      for (const target of scrollTargets) {
        target.removeEventListener('scroll', sync)
      }
      window.parent?.removeEventListener?.('resize', sync)
      window.removeEventListener('resize', sync)

      const remaining = bumpOwnerCount(parentDoc!, -1)
      if (remaining === 0) {
        button?.remove()
        parentDoc?.getElementById(STYLE_ID)?.remove()
        delete parentDoc?.documentElement.dataset[OWNER_COUNT_KEY]
      }
    }
  }, [ownerId])

  return null
}
