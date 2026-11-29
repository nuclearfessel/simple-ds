import { FormShipping as FormShippingImpl, type FormShippingProps } from './FormPatterns'

export type { FormShippingProps }

/** Pattern wrapper with readable props for library parity. */
export function FormShipping(props: FormShippingProps) {
  return <FormShippingImpl {...props} />
}
