import { useId, useState, type HTMLAttributes, type ReactNode } from 'react'
import './Accordion.css'

export type AccordionItemData = {
  title?: string
  content?: ReactNode
}

export type AccordionProps = {
  /** Default title for items created from the single-item Figma example */
  title?: string
  /** Default panel body */
  content?: ReactNode
  items?: AccordionItemData[]
  allowMultiple?: boolean
  defaultOpenIndexes?: number[]
} & Omit<HTMLAttributes<HTMLDivElement>, 'children'>

function ChevronIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="sds-accordion__chevron">
      <path
        d="M5 8l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const defaultItems: AccordionItemData[] = [
  {
    title: 'What is Simple DS?',
    content:
      'Answer the frequently asked question in a simple sentence, a longish paragraph, or even in a list.',
  },
  { title: 'How do tokens work?', content: 'Second panel content.' },
  { title: 'Where are components?', content: 'Third panel content.' },
  { title: 'How do I contribute?', content: 'Fourth panel content.' },
]

/** Accordion - Figma `7753:4779` (Accordion Item `7753:4634` Open / Closed) */
export function Accordion({
  title = 'Title',
  content,
  items,
  allowMultiple = false,
  defaultOpenIndexes = [0],
  className,
  ...rest
}: AccordionProps) {
  const baseId = useId()
  const resolvedItems =
    items ??
    [
      { title, content: content ?? defaultItems[0].content },
      ...defaultItems.slice(1),
    ]

  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpenIndexes))

  function toggle(index: number) {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : [])
      if (prev.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  const classes = ['sds-accordion', className].filter(Boolean).join(' ')

  return (
    <div className={classes} {...rest}>
      {resolvedItems.map((item, index) => {
        const isOpen = open.has(index)
        const buttonId = `${baseId}-trigger-${index}`
        const panelId = `${baseId}-panel-${index}`
        return (
          <div
            key={`${item.title}-${index}`}
            className={[
              'sds-accordion__item',
              isOpen ? 'sds-accordion__item--open' : 'sds-accordion__item--closed',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <button
              type="button"
              id={buttonId}
              className="sds-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(index)}
            >
              <span className="sds-accordion__title">{item.title ?? title}</span>
              <ChevronIcon />
            </button>
            {isOpen ? (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="sds-accordion__panel"
              >
                {item.content}
              </div>
            ) : null}
          </div>
        )
      })}
    </div>
  )
}

export default Accordion