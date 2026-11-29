import { PageAccordion as PageAccordionImpl, type PageAccordionProps } from './SectionPatterns'

export type { PageAccordionProps }

/** Pattern wrapper with readable props for library parity. */
export function PageAccordion(props: PageAccordionProps) {
  return <PageAccordionImpl {...props} />
}
