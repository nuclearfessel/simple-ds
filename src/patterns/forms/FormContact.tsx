import { FormContact as FormContactImpl, type FormContactProps } from './FormPatterns'

export type { FormContactProps }

/** Pattern wrapper with readable props for library parity. */
export function FormContact(props: FormContactProps) {
  return <FormContactImpl {...props} />
}
