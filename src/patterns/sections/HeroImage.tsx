import { HeroImage as HeroImageImpl, type HeroImageProps } from './SectionPatterns'

export type { HeroImageProps }

/** Pattern wrapper with readable props for library parity. */
export function HeroImage(props: HeroImageProps) {
  return <HeroImageImpl {...props} />
}
