import { FormForgotPassword as FormForgotPasswordImpl, type FormForgotPasswordProps } from './FormPatterns'

export type { FormForgotPasswordProps }

/** Pattern wrapper with readable props for library parity. */
export function FormForgotPassword(props: FormForgotPasswordProps) {
  return <FormForgotPasswordImpl {...props} />
}
