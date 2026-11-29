import { PageProduct as PageProductImpl, type PageProductProps } from './SectionPatterns'

export type { PageProductProps }

/** Pattern wrapper with readable props for library parity. */
export function PageProduct(props: PageProductProps) {
  return <PageProductImpl {...props} />
}
