import { CardGridImage as CardGridImageImpl, type CardGridImageProps } from './SectionPatterns'

export type { CardGridImageProps }

/** Pattern wrapper with readable props for library parity. */
export function CardGridImage(props: CardGridImageProps) {
  return <CardGridImageImpl {...props} />
}
