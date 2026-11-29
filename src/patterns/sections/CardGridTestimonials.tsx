import { CardGridTestimonials as CardGridTestimonialsImpl, type CardGridTestimonialsProps } from './SectionPatterns'

export type { CardGridTestimonialsProps }

/** Pattern wrapper with readable props for library parity. */
export function CardGridTestimonials(props: CardGridTestimonialsProps) {
  return <CardGridTestimonialsImpl {...props} />
}
