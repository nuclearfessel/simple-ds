import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { CheckboxField } from '../../components/CheckboxField'
import { InputField } from '../../components/InputField'
import { SelectField } from '../../components/SelectField'
import { TextareaField } from '../../components/TextareaField'
import { TextLink } from '../../components/TextLink'
import '../patterns.css'

/** Form Register — Figma `197:19742` */
export function FormRegister() {
  return (
    <form className="sds-form" onSubmit={(e) => e.preventDefault()}>
      <InputField label="Email" defaultValue="Value" />
      <InputField label="Password" type="password" defaultValue="Value" />
      <CheckboxField label="I agree to the terms" showDescription={false} valueType="checked" />
      <ButtonGroup align="justify">
        <Button variant="neutral">Cancel</Button>
        <Button variant="primary">Register</Button>
      </ButtonGroup>
    </form>
  )
}

/** Form Log In — Figma `197:19740` */
export function FormLogIn() {
  return (
    <form className="sds-form" onSubmit={(e) => e.preventDefault()}>
      <InputField label="Email" defaultValue="Value" />
      <InputField label="Password" type="password" defaultValue="Value" />
      <ButtonGroup align="justify">
        <Button variant="neutral">Cancel</Button>
        <Button variant="primary">Sign In</Button>
      </ButtonGroup>
      <TextLink href="#forgot">Forgot password?</TextLink>
    </form>
  )
}

/** Form Newsletter — Figma `197:19743` */
export function FormNewsletter() {
  return (
    <form className="sds-form sds-form--inline" onSubmit={(e) => e.preventDefault()}>
      <InputField
        label="Email address"
        showLabel={false}
        defaultValue="you@example.com"
        placeholder="you@example.com"
      />
      <Button type="submit">Submit</Button>
    </form>
  )
}

/** Form Contact — Figma `197:19741` */
export function FormContact() {
  return (
    <form className="sds-form" onSubmit={(e) => e.preventDefault()}>
      <InputField label="Name" defaultValue="Value" />
      <InputField label="Surname" defaultValue="Value" />
      <InputField label="Email" defaultValue="Value" />
      <TextareaField label="Message" defaultValue="Value" />
      <ButtonGroup align="justify">
        <Button variant="neutral">Cancel</Button>
        <Button variant="primary">Submit</Button>
      </ButtonGroup>
    </form>
  )
}

/** Form Shipping — Figma `197:23153` */
export function FormShipping() {
  return (
    <form className="sds-form" onSubmit={(e) => e.preventDefault()}>
      <div className="sds-form__legend">
        <h3 className="sds-form__legend-title">Shipping information</h3>
        <p className="sds-form__legend-body">We ship within 2 working days</p>
      </div>
      <InputField label="Full Name" defaultValue="Value" />
      <SelectField label="Location" defaultValue="us">
        <option value="us">United States</option>
        <option value="ca">Canada</option>
        <option value="uk">United Kingdom</option>
      </SelectField>
      <TextareaField label="Delivery note" defaultValue="Value" />
      <CheckboxField
        label="I accept the terms"
        showDescription={false}
        valueType="checked"
      />
      <ButtonGroup align="stack">
        <Button variant="primary">Save shipping information</Button>
        <Button variant="neutral">Cancel</Button>
      </ButtonGroup>
    </form>
  )
}

/** Form Forgot Password — Figma `197:19744` */
export function FormForgotPassword() {
  return (
    <form className="sds-form" onSubmit={(e) => e.preventDefault()}>
      <InputField label="Email" defaultValue="Value" />
      <ButtonGroup align="justify">
        <Button variant="neutral">Cancel</Button>
        <Button variant="primary">Reset Password</Button>
      </ButtonGroup>
    </form>
  )
}
