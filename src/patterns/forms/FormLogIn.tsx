import { FormLogIn as FormLogInImpl, type FormLogInProps } from './FormPatterns'

export type { FormLogInProps }

/** Pattern wrapper with readable props for library parity. */
export function FormLogIn(props: FormLogInProps) {
  return <FormLogInImpl {...props} />
}
