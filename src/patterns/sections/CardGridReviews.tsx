import { CardGridReviews as CardGridReviewsImpl, type CardGridReviewsProps } from './SectionPatterns'

export type { CardGridReviewsProps }

/** Pattern wrapper with readable props for library parity. */
export function CardGridReviews(props: CardGridReviewsProps) {
  return <CardGridReviewsImpl {...props} />
}
