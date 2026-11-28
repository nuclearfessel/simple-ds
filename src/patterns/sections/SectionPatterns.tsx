import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { FormContact, FormNewsletter } from '../forms/FormPatterns'
import '../patterns.css'

function SectionHeading({
  title,
  subtitle,
}: {
  title: string
  subtitle?: string
}) {
  return (
    <div className="sds-section__heading">
      <h2 className="sds-section__title">{title}</h2>
      {subtitle ? <p className="sds-section__subtitle">{subtitle}</p> : null}
    </div>
  )
}

/** Hero Basic — Figma `348:15896` */
export function HeroBasic() {
  return (
    <section className="sds-section sds-section--hero">
      <SectionHeading title="Title" subtitle="Subtitle" />
    </section>
  )
}

/** Hero Actions — Figma `348:15901` */
export function HeroActions() {
  return (
    <section className="sds-section sds-section--hero">
      <SectionHeading title="Title" subtitle="Subtitle" />
      <ButtonGroup align="start">
        <Button variant="primary">Button</Button>
        <Button variant="neutral">Button</Button>
      </ButtonGroup>
    </section>
  )
}

/** Hero Newsletter — Figma `348:15919` */
export function HeroNewsletter() {
  return (
    <section className="sds-section sds-section--hero">
      <SectionHeading title="Title" subtitle="Subtitle" />
      <FormNewsletter />
    </section>
  )
}

/** Hero Form — Figma `348:15933` */
export function HeroForm() {
  return (
    <section className="sds-section sds-section--hero sds-section--panel">
      <SectionHeading
        title="Title"
        subtitle="Subtitle supporting the primary form action on this hero."
      />
      <div className="sds-section__form">
        <FormContact />
      </div>
    </section>
  )
}

/** Hero Image — Figma `348:15970` */
export function HeroImage() {
  return (
    <section className="sds-section sds-section--hero sds-section--panel">
      <div>
        <SectionHeading title="Title" subtitle="Subtitle" />
        <ButtonGroup align="start">
          <Button variant="primary">Button</Button>
          <Button variant="neutral">Button</Button>
        </ButtonGroup>
      </div>
      <div className="sds-section__media" aria-hidden="true" />
    </section>
  )
}

/** Page Newsletter — Figma `348:15133` */
export function PageNewsletter() {
  return (
    <section className="sds-section sds-section--hero-center">
      <SectionHeading
        title="Follow the latest trends"
        subtitle="With our daily newsletter"
      />
      <FormNewsletter />
    </section>
  )
}

/** Page Accordion — Figma `348:13173` (simplified content pattern) */
export function PageAccordion() {
  const items = [
    ['What is Simple DS?', 'A token-driven design system for product UI.'],
    ['How do themes work?', 'Semantic tokens switch under data-theme light/dark.'],
    ['Where are forms?', 'Composed patterns live under the Forms section in Storybook.'],
  ] as const

  return (
    <section className="sds-section">
      <SectionHeading title="FAQs" subtitle="Answers to common questions" />
      <div className="sds-section-accordion">
        {items.map(([q, a]) => (
          <details key={q} className="sds-section-accordion__item">
            <summary className="sds-section-accordion__summary">{q}</summary>
            <p className="sds-section__body sds-section-accordion__body">{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** Card Grid Icon — Figma `348:13221` */
export function CardGridIcon() {
  return (
    <section className="sds-section">
      <SectionHeading title="Heading" subtitle="Subheading" />
      <div className="sds-section__grid">
        {['Title', 'Title', 'Title'].map((title, i) => (
          <article key={i} className="sds-section-card">
            <div className="sds-section-card__icon" aria-hidden="true" />
            <h3 className="sds-section-card__title">{title}</h3>
            <p className="sds-section-card__body">
              Body text for whatever you’d like to say. Add main takeaway points, quotes, or a short
              story.
            </p>
            <ButtonGroup align="start">
              <Button size="small" variant="primary">
                Button
              </Button>
              <Button size="small" variant="subtle">
                Button
              </Button>
            </ButtonGroup>
          </article>
        ))}
      </div>
    </section>
  )
}

/** Panel Image Content — Figma `348:13474` */
export function PanelImageContent() {
  return (
    <section className="sds-section sds-section--panel">
      <div className="sds-section__media" aria-hidden="true" />
      <div>
        <SectionHeading title="Heading" subtitle="Subheading" />
        <p className="sds-section__body">
          Body text for your whole article or post. Use this panel to pair narrative content with a
          supporting image.
        </p>
      </div>
    </section>
  )
}

/** Panel Image Content Reverse — Figma `348:15101` */
export function PanelImageContentReverse() {
  return (
    <section className="sds-section sds-section--panel sds-section--panel-reverse">
      <div className="sds-section__media" aria-hidden="true" />
      <div>
        <SectionHeading title="Heading" subtitle="Subheading" />
        <p className="sds-section__body">
          Same panel pattern with media and copy reversed for layout rhythm.
        </p>
      </div>
    </section>
  )
}

/** Header — Figma `2287:22651` (desktop default, simplified) */
export function HeaderPattern() {
  return (
    <header className="sds-header">
      <p className="sds-header__brand">Simple DS</p>
      <ul className="sds-header__nav">
        {['Products', 'Solutions', 'Community', 'Resources', 'Pricing', 'Contact'].map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
      <div className="sds-header__actions">
        <Button size="small" variant="subtle">
          Sign in
        </Button>
        <Button size="small" variant="primary">
          Sign up
        </Button>
      </div>
    </header>
  )
}

/** Footer — Figma `321:11357` (desktop, simplified link columns) */
export function FooterPattern() {
  const columns = [
    ['Use cases', ['UI design', 'UX design', 'Wireframing', 'Diagramming']],
    ['Explore', ['Design', 'Prototyping', 'Development', 'Design systems']],
    ['Resources', ['Blog', 'Best practices', 'Colors', 'Color wheel']],
    ['Company', ['About us', 'Careers', 'Newsroom', 'Contact']],
  ] as const

  return (
    <footer className="sds-footer">
      {columns.map(([title, links]) => (
        <div key={title} className="sds-footer__col">
          <p className="sds-footer__title">{title}</p>
          {links.map((link) => (
            <a key={link} href="#">
              {link}
            </a>
          ))}
        </div>
      ))}
    </footer>
  )
}
