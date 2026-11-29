import { HeroBasic as HeroBasicImpl, type HeroBasicProps } from './SectionPatterns'

export type { HeroBasicProps }

/** Pattern wrapper with readable props for library parity. */
export function HeroBasic(props: HeroBasicProps) {
  return <HeroBasicImpl {...props} />
}
