import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react'
import { IconButton } from '../src/components/IconButton/IconButton'
import './DocsCodeBlock.css'

export type DocsCodeChrome = 'toolbar' | 'minimal'

type DocsCodeBlockProps = {
  code: string
  language?: string
  chrome?: DocsCodeChrome
  showLanguage?: boolean
  showCopy?: boolean
}

function normalizeCode(value: string) {
  return value.replace(/\r\n/g, '\n').replace(/\n$/, '')
}

function languageLabel(language?: string) {
  if (!language) return ''
  return language.replace(/^language-/, '').trim().toUpperCase()
}

/** Docs fence matching Figma Code Block (`Chrome=Toolbar` | `Chrome=Minimal`). */
export function DocsCodeBlock({
  code,
  language,
  chrome = 'toolbar',
  showLanguage = true,
  showCopy = true,
}: DocsCodeBlockProps) {
  const label = languageLabel(language)
  const text = normalizeCode(code)
  const [copied, setCopied] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const onCopy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        const area = document.createElement('textarea')
        area.value = text
        area.setAttribute('readonly', '')
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
      }
      setCopied(true)
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }, [text])

  const withToolbar = chrome === 'toolbar'

  return (
    <div
      className={[
        'sds-code-block',
        withToolbar ? 'sds-code-block--toolbar' : 'sds-code-block--minimal',
      ].join(' ')}
      data-language={label || undefined}
    >
      {withToolbar ? (
        <div className="sds-code-block__toolbar">
          {showLanguage && label ? (
            <span className="sds-code-block__language">{label}</span>
          ) : (
            <span className="sds-code-block__language sds-code-block__language--empty" />
          )}
          {showCopy ? (
            <IconButton
              className="sds-code-block__copy"
              aria-label={copied ? 'Copied' : 'Copy code'}
              iconName="Copy"
              variant="subtle"
              size="small"
              onClick={() => void onCopy()}
            />
          ) : null}
        </div>
      ) : null}
      <div className="sds-code-block__body">
        <pre className="sds-code-block__pre">
          <code className="sds-code-block__code">{text}</code>
        </pre>
      </div>
    </div>
  )
}

function childToString(children: ReactNode): string {
  if (typeof children === 'string') return children
  if (typeof children === 'number') return String(children)
  if (Array.isArray(children)) return children.map(childToString).join('')
  return ''
}

function isMinimalMeta(className?: string, metastring?: string) {
  const haystack = `${className ?? ''} ${metastring ?? ''}`.toLowerCase()
  return /\bminimal\b/.test(haystack) || /\bchrome[=:]minimal\b/.test(haystack)
}

type MdxCodeProps = ComponentPropsWithoutRef<'code'> & {
  metastring?: string
  'data-meta'?: string
}

/**
 * MDX `code` override: fences → Figma Code Block; inline → SDS inline code.
 * Add `minimal` in the fence meta for Chrome=Minimal (` ```bash minimal `).
 */
export function DocsMdxCode({
  className,
  children,
  metastring,
  'data-meta': dataMeta,
  ...rest
}: MdxCodeProps) {
  const text = childToString(children)
  const languageClass = className
    ?.split(/\s+/)
    .find((part) => part.startsWith('language-'))
  const isFence =
    Boolean(languageClass) || (typeof children === 'string' && /[\n\r]/.test(children))

  if (!isFence) {
    return (
      <code className={['sds-docs-inline-code', className].filter(Boolean).join(' ')} {...rest}>
        {children}
      </code>
    )
  }

  const language = languageClass?.replace(/^language-/, '') || undefined
  const chrome: DocsCodeChrome = isMinimalMeta(className, metastring ?? dataMeta)
    ? 'minimal'
    : 'toolbar'

  return (
    <DocsCodeBlock
      code={text}
      language={language}
      chrome={chrome}
      showLanguage={chrome === 'toolbar'}
      showCopy={chrome === 'toolbar'}
    />
  )
}

/** Drop the extra MDX `<pre>` shell so fences aren't double-boxed. */
export function DocsMdxPre({ children }: { children?: ReactNode }) {
  return <>{children}</>
}
