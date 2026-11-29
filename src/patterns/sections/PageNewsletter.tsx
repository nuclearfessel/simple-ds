import { PageNewsletter as PageNewsletterImpl, type PageNewsletterProps } from './SectionPatterns'

export type { PageNewsletterProps }

/** Pattern wrapper with readable props for library parity. */
export function PageNewsletter(props: PageNewsletterProps) {
  return <PageNewsletterImpl {...props} />
}
