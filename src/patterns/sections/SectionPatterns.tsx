import { Accordion } from '../../components/Accordion'
import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { Card } from '../../components/Card'
import { Footer, type FooterProps } from '../../components/Footer'
import { Header, type HeaderProps } from '../../components/Header'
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

/** Page Accordion - Figma `348:13173` (composes Components/Accordion) */
export function PageAccordion({
  title = 'FAQs',
  subtitle = 'Answers to common questions',
  items = defaultFaqItems,
  allowMultiple = false,
}: PageAccordionProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} align="center" />
      <Accordion
        allowMultiple={allowMultiple}
        items={items.map((item) => ({ title: item.question, content: item.answer }))}
      />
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
          <Card key={card.title} body={card.body}>
            <div className="sds-section-card__lead">
              <div className="sds-section-card__icon" aria-hidden="true">
                <InfoIcon />
              </div>
              <h3 className="sds-card__heading">{card.title}</h3>
            </div>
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
          </Card>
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

export type HeaderPatternProps = HeaderProps

/** @deprecated Use `Header` from components — Figma `7717:3642` */
export const HeaderPattern = Header

export type FooterPatternProps = FooterProps

/** @deprecated Use `Footer` from components — Figma `7717:4142` */
export const FooterPattern = Footer
