import { HeroNewsletter as HeroNewsletterImpl, type HeroNewsletterProps } from './SectionPatterns'

export type { HeroNewsletterProps }

/** Pattern wrapper with readable props for library parity. */
export function HeroNewsletter(props: HeroNewsletterProps) {
  return <HeroNewsletterImpl {...props} />
}
