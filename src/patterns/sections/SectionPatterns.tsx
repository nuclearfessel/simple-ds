import { Accordion } from '../../components/Accordion'
import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { Card } from '../../components/Card'
import { Footer, type FooterProps } from '../../components/Footer'
import { Header, type HeaderProps } from '../../components/Header'
import { FormContact, FormNewsletter } from '../forms/FormPatterns'
import '../patterns.css'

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
    answer: 'Composed patterns live under Patterns and Recipes in Storybook.',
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
    body: 'Patterns and recipes composed for product-ready layouts.',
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
          <Card
            key={card.title}
            assetType="icon"
            variant="stroke"
            direction="vertical"
            iconTrue
            iconName="Info"
            heading={card.title}
            body={card.body}
            buttonLabel={card.primaryLabel ?? 'Button'}
            secondaryButtonLabel={
              showSecondaryAction ? (card.secondaryLabel ?? 'Button') : undefined
            }
          />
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

/** @deprecated Use `Header` from components — Figma `2287:22651` */
export const HeaderPattern = Header

export type FooterPatternProps = FooterProps

/** @deprecated Use `Footer` from components — Figma `321:11357` */
export const FooterPattern = Footer

export type CardGridImageProps = CardGridIconProps
export type CardGridContentListProps = CardGridIconProps
export type CardGridPricingProps = CardGridIconProps
export type CardGridTestimonialsProps = CardGridIconProps
export type CardGridReviewsProps = CardGridIconProps
export type PanelImageContentReverseProps = Omit<PanelImageContentProps, 'reverse'>

/** Card Grid Image - Figma `348:14431` */
export function CardGridImage({
  title = 'Heading',
  subtitle = 'Subheading',
  cards = defaultCards,
  showSecondaryAction = true,
}: CardGridImageProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="sds-section__grid">
        {cards.map((card) => (
          <Card
            key={card.title}
            assetType="image"
            variant="stroke"
            direction="vertical"
            heading={card.title}
            body={card.body}
            buttonLabel={card.primaryLabel ?? 'Button'}
            secondaryButtonLabel={
              showSecondaryAction ? (card.secondaryLabel ?? 'Button') : undefined
            }
          />
        ))}
      </div>
    </section>
  )
}

/** Card Grid Content List - Figma `348:13407` */
export function CardGridContentList(props: CardGridIconProps) {
  return <CardGridIcon {...props} />
}

/** Card Grid Pricing - Figma `348:14983` */
export function CardGridPricing({
  title = 'Pricing',
  subtitle = 'Choose a plan',
  cards = defaultCards.slice(0, 3),
  showSecondaryAction = false,
}: CardGridIconProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} align="center" />
      <div className="sds-section__grid">
        {cards.map((card) => (
          <Card
            key={card.title}
            assetType="icon"
            variant="stroke"
            direction="vertical"
            iconTrue
            iconName="CreditCard"
            heading={card.title}
            body={card.body}
            buttonLabel={card.primaryLabel ?? 'Choose'}
            secondaryButtonLabel={
              showSecondaryAction ? (card.secondaryLabel ?? 'Details') : undefined
            }
          />
        ))}
      </div>
    </section>
  )
}

/** Card Grid Testimonials - Figma `348:13347` */
export function CardGridTestimonials({
  title = 'Testimonials',
  subtitle = 'What customers say',
  cards = defaultCards.slice(0, 3),
}: CardGridIconProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} align="center" />
      <div className="sds-section__grid">
        {cards.map((card) => (
          <Card
            key={card.title}
            assetType="icon"
            variant="default"
            direction="vertical"
            iconTrue
            iconName="MessageCircle"
            heading={card.title}
            body={card.body}
            showButton={false}
          />
        ))}
      </div>
    </section>
  )
}

/** Card Grid Reviews - Figma `348:15213` */
export function CardGridReviews({
  title = 'Reviews',
  subtitle = 'Ratings from recent buyers',
  cards = defaultCards.slice(0, 3),
}: CardGridIconProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} align="center" />
      <div className="sds-section__grid">
        {cards.map((card) => (
          <Card
            key={card.title}
            assetType="icon"
            variant="stroke"
            direction="vertical"
            iconTrue
            iconName="Star"
            heading={card.title}
            body={card.body}
            showButton={false}
          />
        ))}
      </div>
    </section>
  )
}

export type PageProductProps = {
  title?: string
  subtitle?: string
  body?: string
  primaryLabel?: string
  mediaLabel?: string
}

/** Page Product - Figma `348:15147` */
export function PageProduct({
  title = 'Product name',
  subtitle = 'Short product pitch',
  body = 'Describe materials, fit, and what makes this product worth adding to the cart.',
  primaryLabel = 'Add to cart',
  mediaLabel = 'Product photo',
}: PageProductProps) {
  return (
    <section className="sds-section sds-section--page sds-section--panel">
      <div className="sds-section__media" role="img" aria-label={mediaLabel} />
      <div className="sds-section__panel-copy">
        <SectionHeading title={title} subtitle={subtitle} />
        <p className="sds-section__body">{body}</p>
        <ButtonGroup align="start">
          <Button variant="primary">{primaryLabel}</Button>
        </ButtonGroup>
      </div>
    </section>
  )
}

export type PageProductResultsProps = {
  title?: string
  subtitle?: string
  cards?: CardGridItem[]
}

/** Page Product Results - Figma `348:13517` */
export function PageProductResults({
  title = 'Results',
  subtitle = 'Matching products',
  cards = defaultCards,
}: PageProductResultsProps) {
  return (
    <section className="sds-section sds-section--page">
      <SectionHeading title={title} subtitle={subtitle} />
      <div className="sds-section__grid">
        {cards.map((card) => (
          <Card
            key={card.title}
            assetType="image"
            variant="stroke"
            direction="vertical"
            heading={card.title}
            body={card.body}
            buttonLabel={card.primaryLabel ?? 'View'}
          />
        ))}
      </div>
    </section>
  )
}

export type PanelImageProps = {
  mediaLabel?: string
  secondMediaLabel?: string
}
export type PanelImageDoubleProps = PanelImageProps

/** Panel Image - Figma `348:15098` */
export function PanelImage({ mediaLabel = 'Feature media' }: PanelImageProps) {
  return (
    <section className="sds-section sds-section--page">
      <div className="sds-section__media" role="img" aria-label={mediaLabel} />
    </section>
  )
}

/** Panel Image Double - Figma `348:13470` */
export function PanelImageDouble({
  mediaLabel = 'Feature media',
  secondMediaLabel = 'Supporting media',
}: PanelImageDoubleProps) {
  return (
    <section className="sds-section sds-section--page sds-section--panel">
      <div className="sds-section__media" role="img" aria-label={mediaLabel} />
      <div className="sds-section__media" role="img" aria-label={secondMediaLabel} />
    </section>
  )
}
