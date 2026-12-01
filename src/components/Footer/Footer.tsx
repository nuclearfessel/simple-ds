import './Footer.css'

export type FooterColumn = {
  title: string
  links: string[]
}

export type FooterProps = {
  brand?: string
  columns?: FooterColumn[]
  className?: string
}

const defaultFooterColumns: FooterColumn[] = [
  { title: 'Use cases', links: ['UI design', 'UX design', 'Wireframing', 'Diagramming'] },
  { title: 'Explore', links: ['Design', 'Prototyping', 'Development', 'Design systems'] },
  { title: 'Resources', links: ['Blog', 'Best practices', 'Colors', 'Color wheel'] },
  { title: 'Company', links: ['About us', 'Careers', 'Newsroom', 'Contact'] },
]

/** Footer - Figma component set `321:11357` (Desktop `7717:4142`) */
export function Footer({
  brand = 'Simple DS',
  columns = defaultFooterColumns,
  className,
}: FooterProps) {
  return (
    <footer className={['sds-footer', className].filter(Boolean).join(' ')}>
      <div className="sds-footer__brand">
        <p className="sds-footer__brand-name">{brand}</p>
        <p className="sds-footer__brand-body">
          Token-driven components and patterns for product UI.
        </p>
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

export default Footer