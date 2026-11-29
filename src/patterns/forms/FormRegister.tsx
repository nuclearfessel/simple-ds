import { FormRegister as FormRegisterImpl, type FormRegisterProps } from './FormPatterns'

export type { FormRegisterProps }

/** Pattern wrapper with readable props for library parity. */
export function FormRegister(props: FormRegisterProps) {
  return <FormRegisterImpl {...props} />
}
