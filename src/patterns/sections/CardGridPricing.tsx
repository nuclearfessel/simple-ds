import { CardGridPricing as CardGridPricingImpl, type CardGridPricingProps } from './SectionPatterns'

export type { CardGridPricingProps }

/** Pattern wrapper with readable props for library parity. */
export function CardGridPricing(props: CardGridPricingProps) {
  return <CardGridPricingImpl {...props} />
}
