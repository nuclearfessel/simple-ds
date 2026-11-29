import { HeroActions as HeroActionsImpl, type HeroActionsProps } from './SectionPatterns'

export type { HeroActionsProps }

/** Pattern wrapper with readable props for library parity. */
export function HeroActions(props: HeroActionsProps) {
  return <HeroActionsImpl {...props} />
}
