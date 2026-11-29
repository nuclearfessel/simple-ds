import { PageProductResults as PageProductResultsImpl, type PageProductResultsProps } from './SectionPatterns'

export type { PageProductResultsProps }

/** Pattern wrapper with readable props for library parity. */
export function PageProductResults(props: PageProductResultsProps) {
  return <PageProductResultsImpl {...props} />
}
