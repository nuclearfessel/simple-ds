import { CardGridContentList as CardGridContentListImpl, type CardGridContentListProps } from './SectionPatterns'

export type { CardGridContentListProps }

/** Pattern wrapper with readable props for library parity. */
export function CardGridContentList(props: CardGridContentListProps) {
  return <CardGridContentListImpl {...props} />
}
