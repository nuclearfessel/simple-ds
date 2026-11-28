import { useId, useState } from 'react'
import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { IconButton } from '../../components/IconButton'
import { FormContact, FormNewsletter } from '../forms/FormPatterns'
import '../patterns.css'

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M12 10.5v6M12 7.5h.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export type SectionHeadingProps = {
  title: string
  subtitle?: string
  align?: 'start' | 'center'
  size?: 'hero' | 'section'
}

export function SectionHeading({
  title,
  subtitle,
  align = 'start',
  size = 'section',
}: SectionHeadingProps) {
  return (
    <div
      className={[
        'sds-section__heading',
        align === 'center' && 'sds-section__heading--center',
        size === 'hero' && 'sds-section__heading--hero',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <h2 className="sds-section__title">{title}</h2>
      {subtitle ? <p className="sds-section__subtitle">{subtitle}</p> : null}
    </div>
  )
}

export type HeroBasicProps = {
  title?: string
  subtitle?: string
}

/** Hero Basic - Figma `348:15896` */
export function HeroBasic({ title = 'Title', subtitle = 'Subtitle' }: HeroBasicProps) {
  return (
    <section className="sds-section sds-section--hero sds-section--hero-center">
      <SectionHeading title={title} subtitle={subtitle} align="center" size="hero" />
    </section>
  )
}

export type HeroActionsProps = {
  title?: string
  subtitle?: string
  primaryLabel?: string
  secondaryLabel?: string
  onPrimary?: () => void
  onSecondary?: () => void
}

/** Hero Actions - Figma `348:15901` */
export function HeroActions({
  title = 'Title',
  subtitle = 'Subtitle',
  primaryLabel = 'Button',
  secondaryLabel = 'Button',
  onPrimary,
  onSecondary,
}: HeroActionsProps) {
  return (
    <section className="sds-section sds-section--hero sds-section--hero-center">
      <SectionHeading title={title} subtitle={subtitle} align="center" size="hero" />
      <ButtonGroup align="center">
        <Button variant="neutral" onClick={onSecondary}>
          {secondaryLabel}
        </Button>
        <Button variant="primary" onClick={onPrimary}>
          {primaryLabel}
        </Button>
      </ButtonGroup>
    </section>
  )
}

export type HeroNewsletterProps = {
  title?: string
  subtitle?: string
  placeholder?: string
  submitLabel?: string
}

/** Hero Newsletter - Figma `348:15919` */
export function HeroNewsletter({
  title = 'Title',
  subtitle = 'Subtitle',
  placeholder = 'you@example.com',
  submitLabel = 'Submit',
}: HeroNewsletterProps) {
  return (
    <section className="sds-section sds-section--hero sds-section--hero-center">
      <SectionHeading title={title} subtitle={subtitle} align="center" size="hero" />
      <div className="sds-section__form sds-section__form--narrow">
        <FormNewsletter placeholder={placeholder} submitLabel={submitLabel} />
      </div>
    </section>
  )
}

export type HeroFormProps = {
  title?: string
  subtitle?: string
  submitLabel?: string
}

/** Hero Form - Figma `348:15933` */
export function HeroForm({
  title = 'Title',
  subtitle = 'Subtitle supporting the primary form action on this hero.',
  submitLabel = 'Submit',
}: HeroFormProps) {
  return (
    <section className="sds-section sds-section--hero sds-section--hero-center">
      <SectionHeading title={title} subtitle={subtitle} align="center" size="hero" />
      <div className="sds-section__form sds-section__form--card">
        <FormContact submitLabel={submitLabel} />
      </div>
    </section>
  )
}

export type HeroImageProps = {
  title?: string
  subtitle?: string
  primaryLabel?: string
  secondaryLabel?: string
  mediaLabel?: string
}

/** Hero Image - Figma `348:15970` (content + media stage) */
export function HeroImage({
  title = 'Title',
  subtitle = 'Subtitle',
  primaryLabel = 'Button',
  secondaryLabel = 'Button',
  mediaLabel = 'Product preview',
}: HeroImageProps) {
  return (
    <section className="sds-section sds-section--hero sds-section--hero-media">
      <div className="sds-section__hero-copy">
        <SectionHeading title={title} subtitle={subtitle} align="center" size="hero" />
        <ButtonGroup align="center">
          <Button variant="neutral">{secondaryLabel}</Button>
          <Button variant="primary">{primaryLabel}</Button>
        </ButtonGroup>
      </div>
      <div className="sds-section__media sds-section__media--hero" role="img" aria-label={mediaLabel} />
    </section>
  )
}

export type PageNewsletterProps = {
  title?: string
  subtitle?: string
  placeholder?: string
  submitLabel?: string
}

/** Page Newsletter - Figma `348:15133` */
export function PageNewsletter({
  title = 'Follow the latest trends',
  subtitle = 'With our daily newsletter',
  placeholder = 'you@example.com',
  submitLabel = 'Submit',
}: PageNewsletterProps) {
  return (
    <section className="sds-section sds-section--page sds-section--hero-center">
      <SectionHeading title={title} subtitle={subtitle} align="center" />
      <div className="sds-section__form sds-section__form--narrow">
        <FormNewsletter placeholder={placeholder} submitLabel={submitLabel} />
      </div>
    </section>
  )
}

export type AccordionItem = { question: string; answer: string }

export type PageAccordionProps = {
  title?: string
  subtitle?: string
  items?: AccordionItem[]
  allowMultiple?: boolean
}

const defaultFaqItems: AccordionItem[] = [
  {
    question: 'What is Simple DS?',
    answer: 'A token-driven design system for product UI.',
  },
  {
    question: 'How do themes work?',
    answer: 'Semantic tokens switch under data-theme light/dark.',
  },
  {
    question: 'Where are forms?',
    answer: 'Composed patterns live under the Forms section in Storybook.',
  },
]

/** Page Accordion - Figma `348:13173` */
export function PageAccordion({
  title = 'FAQs',
  subtitle = 'Answers to common questions',
  items = defaultFaqItems,
  allowMultiple = false,
}: PageAccordionProps) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]))

  function toggle(index: number) {
    setOpen((prev) => {
      const next = new Set(allowMultiple ? prev : [])
      if (prev.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} align="center" />
      <div className="sds-section-accordion">
        {items.map((item, index) => {
          const isOpen = open.has(index)
          return (
            <div
              key={item.question}
              className={['sds-section-accordion__item', isOpen && 'sds-section-accordion__item--open']
                .filter(Boolean)
                .join(' ')}
            >
              <button
                type="button"
                className="sds-section-accordion__summary"
                aria-expanded={isOpen}
                onClick={() => toggle(index)}
              >
                <span>{item.question}</span>
                <span className="sds-section-accordion__chevron" aria-hidden="true" />
              </button>
              {isOpen ? (
                <p className="sds-section__body sds-section-accordion__body">{item.answer}</p>
              ) : null}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export type CardGridItem = {
  title: string
  body: string
  primaryLabel?: string
  secondaryLabel?: string
}

export type CardGridIconProps = {
  title?: string
  subtitle?: string
  cards?: CardGridItem[]
  showSecondaryAction?: boolean
}

const defaultCards: CardGridItem[] = [
  {
    title: 'Design tokens',
    body: 'Color, space, radius, and type scale exported from Foundations.',
    primaryLabel: 'Explore',
    secondaryLabel: 'Docs',
  },
  {
    title: 'Components',
    body: 'Field and action primitives wired to semantic theme tokens.',
    primaryLabel: 'Browse',
    secondaryLabel: 'Docs',
  },
  {
    title: 'Patterns',
    body: 'Forms and sections composed for product-ready layouts.',
    primaryLabel: 'Open',
    secondaryLabel: 'Docs',
  },
  {
    title: 'Theming',
    body: 'Light and dark modes resolve through data-theme semantic maps.',
    primaryLabel: 'Try',
    secondaryLabel: 'Docs',
  },
  {
    title: 'Accessibility',
    body: 'Focus, labels, and contrast baked into interactive controls.',
    primaryLabel: 'Audit',
    secondaryLabel: 'Docs',
  },
  {
    title: 'Storybook',
    body: 'Interactive docs and controls for every published pattern.',
    primaryLabel: 'Launch',
    secondaryLabel: 'Docs',
  },
]

/** Card Grid Icon - Figma `348:13221` */
export function CardGridIcon({
  title = 'Heading',
  subtitle = 'Subheading',
  cards = defaultCards,
  showSecondaryAction = true,
}: CardGridIconProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="sds-section__grid">
        {cards.map((card) => (
          <article key={card.title} className="sds-section-card">
            <div className="sds-section-card__top">
              <div className="sds-section-card__icon" aria-hidden="true">
                <InfoIcon />
              </div>
              <h3 className="sds-section-card__title">{card.title}</h3>
            </div>
            <p className="sds-section-card__body">{card.body}</p>
            <ButtonGroup align="start">
              <Button size="small" variant="neutral">
                {card.primaryLabel ?? 'Button'}
              </Button>
              {showSecondaryAction ? (
                <Button size="small" variant="subtle">
                  {card.secondaryLabel ?? 'Button'}
                </Button>
              ) : null}
            </ButtonGroup>
          </article>
        ))}
      </div>
    </section>
  )
}

export type PanelImageContentProps = {
  title?: string
  subtitle?: string
  body?: string
  reverse?: boolean
  mediaLabel?: string
  primaryLabel?: string
  showAction?: boolean
}

/** Panel Image Content - Figma `348:13474` / Reverse `348:15101` */
export function PanelImageContent({
  title = 'Heading',
  subtitle = 'Subheading',
  body = 'Body text for your whole article or post. Use this panel to pair narrative content with a supporting image.',
  reverse = false,
  mediaLabel = 'Supporting media',
  primaryLabel = 'Learn more',
  showAction = true,
}: PanelImageContentProps) {
  return (
    <section
      className={[
        'sds-section',
        'sds-section--page',
        'sds-section--panel',
        reverse && 'sds-section--panel-reverse',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div className="sds-section__media" role="img" aria-label={mediaLabel} />
      <div className="sds-section__panel-copy">
        <SectionHeading title={title} subtitle={subtitle} />
        <p className="sds-section__body">{body}</p>
        {showAction ? (
          <ButtonGroup align="start">
            <Button variant="primary">{primaryLabel}</Button>
          </ButtonGroup>
        ) : null}
      </div>
    </section>
  )
}

export function PanelImageContentReverse(props: Omit<PanelImageContentProps, 'reverse'>) {
  return <PanelImageContent {...props} reverse />
}

export type HeaderPatternProps = {
  brand?: string
  navItems?: string[]
  signInLabel?: string
  signUpLabel?: string
  defaultOpen?: boolean
}

/** Header - Figma `2287:22651` */
export function HeaderPattern({
  brand = 'Simple DS',
  navItems = ['Products', 'Solutions', 'Community', 'Resources', 'Pricing', 'Contact'],
  signInLabel = 'Sign in',
  signUpLabel = 'Sign up',
  defaultOpen = false,
}: HeaderPatternProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [active, setActive] = useState(navItems[0] ?? '')
  const navId = useId()

  return (
    <header className={['sds-header', open && 'sds-header--open'].filter(Boolean).join(' ')}>
      <div className="sds-header__bar">
        <p className="sds-header__brand">{brand}</p>
        <nav className="sds-header__nav sds-header__nav--desktop" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className={active === item ? 'is-active' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive(item)
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sds-header__actions">
          <Button size="small" variant="subtle">
            {signInLabel}
          </Button>
          <Button size="small" variant="primary">
            {signUpLabel}
          </Button>
          <IconButton
            className="sds-header__menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={navId}
            variant="subtle"
            icon={open ? <CloseIcon /> : <MenuIcon />}
            onClick={() => setOpen((v) => !v)}
          />
        </div>
      </div>
      <nav id={navId} className="sds-header__nav sds-header__nav--mobile" aria-label="Mobile">
        <ul>
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className={active === item ? 'is-active' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  setActive(item)
                  setOpen(false)
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export type FooterPatternProps = {
  brand?: string
  columns?: Array<{ title: string; links: string[] }>
}

const defaultFooterColumns = [
  { title: 'Use cases', links: ['UI design', 'UX design', 'Wireframing', 'Diagramming'] },
  { title: 'Explore', links: ['Design', 'Prototyping', 'Development', 'Design systems'] },
  { title: 'Resources', links: ['Blog', 'Best practices', 'Colors', 'Color wheel'] },
  { title: 'Company', links: ['About us', 'Careers', 'Newsroom', 'Contact'] },
]

/** Footer - Figma `321:11357` */
export function FooterPattern({
  brand = 'Simple DS',
  columns = defaultFooterColumns,
}: FooterPatternProps) {
  return (
    <footer className="sds-footer">
      <div className="sds-footer__brand">
        <p className="sds-footer__brand-name">{brand}</p>
        <p className="sds-footer__brand-body">Token-driven components and patterns for product UI.</p>
      </div>
      <div className="sds-footer__columns">
        {columns.map((col) => (
          <div key={col.title} className="sds-footer__col">
            <p className="sds-footer__title">{col.title}</p>
            {col.links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={(e) => e.preventDefault()}
              >
                {link}
              </a>
            ))}
          </div>
        ))}
      </div>
    </footer>
  )
}
