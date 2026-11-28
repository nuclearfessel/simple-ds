import type { HTMLAttributes } from 'react'
import './Pagination.css'

export type PaginationProps = {
  current?: number
  total?: number
  onChange?: (page: number) => void
} & Omit<HTMLAttributes<HTMLElement>, 'onChange'>

function ArrowLeftIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10 3L5 8l5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M6 3l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function getPaginationRange(current: number, total: number): Array<number | 'gap'> {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  const delta = 1
  const pages = new Set<number>([1, total])

  for (let page = current - delta; page <= current + delta; page += 1) {
    if (page > 1 && page < total) pages.add(page)
  }

  const sorted = [...pages].sort((a, b) => a - b)
  const range: Array<number | 'gap'> = []

  for (let index = 0; index < sorted.length; index += 1) {
    const page = sorted[index]
    const previous = sorted[index - 1]
    if (index > 0 && previous !== undefined && page - previous > 1) {
      range.push('gap')
    }
    range.push(page)
  }

  return range
}

/** Pagination - Figma `9762:899` */
export function Pagination({
  current = 1,
  total = 10,
  onChange,
  className,
  ...rest
}: PaginationProps) {
  const safeTotal = Math.max(1, total)
  const safeCurrent = Math.min(Math.max(1, current), safeTotal)
  const atStart = safeCurrent <= 1
  const atEnd = safeCurrent >= safeTotal
  const pages = getPaginationRange(safeCurrent, safeTotal)

  const classes = ['sds-pagination', className].filter(Boolean).join(' ')

  function select(page: number) {
    if (page < 1 || page > safeTotal || page === safeCurrent) return
    onChange?.(page)
  }

  return (
    <nav className={classes} aria-label="Pagination" {...rest}>
      <button
        type="button"
        className="sds-pagination__edge"
        disabled={atStart}
        aria-disabled={atStart || undefined}
        onClick={() => select(safeCurrent - 1)}
      >
        <ArrowLeftIcon />
        <span>Previous</span>
      </button>
      <ol className="sds-pagination__list">
        {pages.map((entry, index) =>
          entry === 'gap' ? (
            <li key={`gap-${index}`} className="sds-pagination__item">
              <span className="sds-pagination__gap" aria-hidden="true">
                …
              </span>
            </li>
          ) : (
            <li key={entry} className="sds-pagination__item">
              <button
                type="button"
                className={[
                  'sds-pagination__page',
                  entry === safeCurrent && 'sds-pagination__page--current',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-current={entry === safeCurrent ? 'page' : undefined}
                onClick={() => select(entry)}
              >
                {entry}
              </button>
            </li>
          ),
        )}
      </ol>
      <button
        type="button"
        className="sds-pagination__edge"
        disabled={atEnd}
        aria-disabled={atEnd || undefined}
        onClick={() => select(safeCurrent + 1)}
      >
        <span>Next</span>
        <ArrowRightIcon />
      </button>
    </nav>
  )
}

export default Pagination