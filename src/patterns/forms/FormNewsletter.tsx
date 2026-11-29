import { FormNewsletter as FormNewsletterImpl, type FormNewsletterProps } from './FormPatterns'

export type { FormNewsletterProps }

/** Pattern wrapper with readable props for library parity. */
export function FormNewsletter(props: FormNewsletterProps) {
  return <FormNewsletterImpl {...props} />
}
