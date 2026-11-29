import { useCallback, useEffect, useRef, useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  CatalogIcon,
  ICON_NAMES,
  type IconName,
} from '../components/icons/CatalogIcon'
import { DocsSection, DocsShell } from './TokenGallery'

/** Figma Foundations Icons size sections */
export const ICONOGRAPHY_SIZES = [16, 20, 24, 32, 40, 48] as const
export type IconographySize = (typeof ICONOGRAPHY_SIZES)[number]

const DEFAULT_SIZE: IconographySize = 24
const TOAST_MS = 2200
const SNACKBAR_STYLE_ID = 'sds-iconography-snackbar-style'
const SNACKBAR_ID = 'sds-iconography-snackbar'

type ToastState = {
  variant: 'message' | 'alert'
  text: string
} | null

function catalogIconSvg(name: IconName, size: number): string {
  const markup = renderToStaticMarkup(
    <CatalogIcon name={name} size={size} strokeWidth={1.5} />,
  )
  const match = markup.match(/<svg[\s\S]*<\/svg>/i)
  return match ? match[0] : markup
}

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text)
    return
  }
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.left = '-9999px'
  document.body.appendChild(area)
  area.select()
  const ok = document.execCommand('copy')
  document.body.removeChild(area)
  if (!ok) throw new Error('Copy command failed')
}

function hostDocument(): Document {
  try {
    return window.parent?.document ?? document
  } catch {
    return document
  }
}

function readToken(name: string, fallback: string) {
  if (typeof document === 'undefined') return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

function ensureSnackbarStyle(parentDoc: Document) {
  if (parentDoc.getElementById(SNACKBAR_STYLE_ID)) return

  const style = parentDoc.createElement('style')
  style.id = SNACKBAR_STYLE_ID
  style.textContent = `
    #${SNACKBAR_ID} {
      position: fixed;
      left: 50%;
      bottom: ${readToken('--space-400', '16px')};
      z-index: 2147483000;
      transform: translateX(-50%);
      max-width: min(20rem, calc(100vw - ${readToken('--space-800', '32px')}));
      padding: ${readToken('--space-150', '6px')} ${readToken('--space-300', '12px')};
      border-radius: ${readToken('--radius-full', '9999px')};
      background: ${readToken('--background-neutral-default', '#1e1e1e')};
      color: ${readToken('--text-neutral-on-neutral', '#f5f5f5')};
      font-family: ${readToken('--family-sans', 'Inter, system-ui, sans-serif')};
      font-size: ${readToken('--scale-01', '12px')};
      line-height: ${readToken('--line-height-tight', '1.25')};
      text-align: center;
      box-shadow: 0 ${readToken('--space-100', '4px')} ${readToken('--space-300', '12px')} rgb(0 0 0 / 0.18);
      pointer-events: none;
    }

    #${SNACKBAR_ID}[data-variant='alert'] {
      background: ${readToken('--background-danger-default', '#b91c1c')};
      color: ${readToken('--text-danger-on-danger', '#fff')};
    }
  `
  parentDoc.head.appendChild(style)
}

function mountSnackbar(toast: NonNullable<ToastState>) {
  const parentDoc = hostDocument()
  ensureSnackbarStyle(parentDoc)

  let el = parentDoc.getElementById(SNACKBAR_ID)
  if (!el) {
    el = parentDoc.createElement('div')
    el.id = SNACKBAR_ID
    parentDoc.body.appendChild(el)
  }

  el.dataset.variant = toast.variant
  el.setAttribute('role', toast.variant === 'alert' ? 'alert' : 'status')
  el.setAttribute('aria-live', 'polite')
  el.textContent = toast.text
}

function unmountSnackbar() {
  const parentDoc = hostDocument()
  parentDoc.getElementById(SNACKBAR_ID)?.remove()
}

export function IconographyCatalog() {
  const [size, setSize] = useState<IconographySize>(DEFAULT_SIZE)
  const [toast, setToast] = useState<ToastState>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearToastTimer = useCallback(() => {
    if (toastTimer.current) {
      clearTimeout(toastTimer.current)
      toastTimer.current = null
    }
  }, [])

  const showToast = useCallback(
    (next: NonNullable<ToastState>) => {
      clearToastTimer()
      setToast(next)
      toastTimer.current = setTimeout(() => {
        setToast(null)
        toastTimer.current = null
      }, TOAST_MS)
    },
    [clearToastTimer],
  )

  useEffect(() => {
    if (toast) {
      mountSnackbar(toast)
    } else {
      unmountSnackbar()
    }
  }, [toast])

  useEffect(
    () => () => {
      clearToastTimer()
      unmountSnackbar()
    },
    [clearToastTimer],
  )

  const onCopy = async (name: IconName) => {
    try {
      const svg = catalogIconSvg(name, size)
      await copyText(svg)
      showToast({
        variant: 'message',
        text: `Copied ${name} SVG (${size})`,
      })
    } catch {
      showToast({
        variant: 'alert',
        text: `Could not copy ${name} SVG (${size})`,
      })
    }
  }

  return (
    <DocsShell>
      <div className="sds-iconography-toolbar">
        <label className="sds-iconography-toolbar__label" htmlFor="sds-iconography-size">
          Size
        </label>
        <select
          id="sds-iconography-size"
          className="sds-iconography-toolbar__select"
          value={size}
          onChange={(e) => setSize(Number(e.target.value) as IconographySize)}
        >
          {ICONOGRAPHY_SIZES.map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </div>

      <DocsSection title={`Catalog (${ICON_NAMES.length})`}>
        <div className="sds-iconography-grid">
          {ICON_NAMES.map((name) => (
            <button
              key={name}
              type="button"
              className="sds-iconography-cell"
              onClick={() => void onCopy(name)}
              aria-label={`Copy ${name} SVG at ${size}px`}
            >
              <CatalogIcon name={name} size={size} strokeWidth={1.5} />
              <span className="sds-iconography-cell__name">{name}</span>
            </button>
          ))}
        </div>
      </DocsSection>
    </DocsShell>
  )
}
