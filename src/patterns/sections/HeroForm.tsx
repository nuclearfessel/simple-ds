import { HeroForm as HeroFormImpl, type HeroFormProps } from './SectionPatterns'

export type { HeroFormProps }

/** Pattern wrapper with readable props for library parity. */
export function HeroForm(props: HeroFormProps) {
  return <HeroFormImpl {...props} />
}
