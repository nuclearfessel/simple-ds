import { CardGridIcon as CardGridIconImpl, type CardGridIconProps } from './SectionPatterns'

export type { CardGridIconProps }

/** Pattern wrapper with readable props for library parity. */
export function CardGridIcon(props: CardGridIconProps) {
  return <CardGridIconImpl {...props} />
}
