import { useState, type FormEvent } from 'react'
import { Button } from '../../components/Button'
import { ButtonGroup } from '../../components/ButtonGroup'
import { CheckboxField } from '../../components/CheckboxField'
import { InputField } from '../../components/InputField'
import { SelectField } from '../../components/SelectField'
import { TextareaField } from '../../components/TextareaField'
import { TextLink } from '../../components/TextLink'
import '../patterns.css'

export type FormStatus = 'idle' | 'success' | 'error'

function FormStatusBanner({ status, message }: { status: FormStatus; message: string }) {
  if (status === 'idle') return null
  return (
    <p
      className={`sds-form__status sds-form__status--${status}`}
      role={status === 'error' ? 'alert' : 'status'}
    >
      {message}
    </p>
  )
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export type FormRegisterProps = {
  emailLabel?: string
  passwordLabel?: string
  termsLabel?: string
  submitLabel?: string
  initialEmail?: string
  initialPassword?: string
  initialTerms?: boolean
}

/** Form Register - Figma `197:19742` */
export function FormRegister({
  emailLabel = 'Email',
  passwordLabel = 'Password',
  termsLabel = 'I agree to the terms',
  submitLabel = 'Register',
  initialEmail = '',
  initialPassword = '',
  initialTerms = false,
}: FormRegisterProps) {
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState(initialPassword)
  const [terms, setTerms] = useState(initialTerms)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState(false)
  const [termsError, setTermsError] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const emailOk = isValidEmail(email)
    setEmailError(!emailOk)
    setTermsError(!terms)
    if (!emailOk || !password || !terms) {
      setStatus('error')
      setMessage(
        !terms
          ? 'Please accept the terms to continue.'
          : !emailOk
            ? 'Enter a valid email address.'
            : 'Password is required.',
      )
      return
    }
    setStatus('success')
    setMessage(`Account created for ${email.trim()}.`)
  }

  return (
    <form className="sds-form" onSubmit={onSubmit} noValidate>
      <InputField
        label={emailLabel}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setEmailError(false)
          setStatus('idle')
        }}
        showError={emailError}
        error="Enter a valid email"
        placeholder="you@example.com"
      />
      <InputField
        label={passwordLabel}
        type="password"
        autoComplete="new-password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
          setStatus('idle')
        }}
        placeholder="••••••••"
      />
      <CheckboxField
        label={termsLabel}
        showDescription={false}
        valueType={terms ? 'checked' : 'unchecked'}
        onChange={(e) => {
          setTerms(e.target.checked)
          setTermsError(false)
          setStatus('idle')
        }}
        aria-invalid={termsError || undefined}
      />
      <ButtonGroup align="justify">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </ButtonGroup>
      <FormStatusBanner status={status} message={message} />
    </form>
  )
}

export type FormLogInProps = {
  emailLabel?: string
  passwordLabel?: string
  submitLabel?: string
  forgotLabel?: string
  initialEmail?: string
  initialPassword?: string
}

/** Form Log In - Figma `197:19740` */
export function FormLogIn({
  emailLabel = 'Email',
  passwordLabel = 'Password',
  submitLabel = 'Sign In',
  forgotLabel = 'Forgot password?',
  initialEmail = '',
  initialPassword = '',
}: FormLogInProps) {
  const [email, setEmail] = useState(initialEmail)
  const [password, setPassword] = useState(initialPassword)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const emailOk = isValidEmail(email)
    setEmailError(!emailOk)
    if (!emailOk || !password) {
      setStatus('error')
      setMessage(!emailOk ? 'Enter a valid email address.' : 'Password is required.')
      return
    }
    setStatus('success')
    setMessage(`Signed in as ${email.trim()}.`)
  }

  return (
    <form className="sds-form" onSubmit={onSubmit} noValidate>
      <InputField
        label={emailLabel}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setEmailError(false)
          setStatus('idle')
        }}
        showError={emailError}
        error="Enter a valid email"
        placeholder="you@example.com"
      />
      <InputField
        label={passwordLabel}
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => {
          setPassword(e.target.value)
          setStatus('idle')
        }}
        placeholder="••••••••"
      />
      <ButtonGroup align="justify">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </ButtonGroup>
      <TextLink
        href="#forgot"
        onClick={(e) => {
          e.preventDefault()
          setStatus('idle')
          setMessage('')
          window.alert('Open the Forgot Password pattern for reset flow.')
        }}
      >
        {forgotLabel}
      </TextLink>
      <FormStatusBanner status={status} message={message} />
    </form>
  )
}

export type FormNewsletterProps = {
  placeholder?: string
  submitLabel?: string
  initialEmail?: string
}

/** Form Newsletter - Figma `197:19743` */
export function FormNewsletter({
  placeholder = 'you@example.com',
  submitLabel = 'Submit',
  initialEmail = '',
}: FormNewsletterProps) {
  const [email, setEmail] = useState(initialEmail)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!isValidEmail(email)) {
      setStatus('error')
      setMessage('Enter a valid email to subscribe.')
      return
    }
    setStatus('success')
    setMessage(`Subscribed ${email.trim()}.`)
    setEmail('')
  }

  return (
    <form className="sds-form sds-form--inline" onSubmit={onSubmit} noValidate>
      <InputField
        label="Email address"
        showLabel={false}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setStatus('idle')
        }}
        placeholder={placeholder}
        showError={status === 'error'}
        error="Enter a valid email"
      />
      <Button type="submit" variant="primary">
        {submitLabel}
      </Button>
      <FormStatusBanner status={status} message={message} />
    </form>
  )
}

export type FormContactProps = {
  nameLabel?: string
  surnameLabel?: string
  emailLabel?: string
  messageLabel?: string
  submitLabel?: string
  initialName?: string
  initialSurname?: string
  initialEmail?: string
  initialMessage?: string
}

/** Form Contact - Figma `197:19741` */
export function FormContact({
  nameLabel = 'Name',
  surnameLabel = 'Surname',
  emailLabel = 'Email',
  messageLabel = 'Message',
  submitLabel = 'Submit',
  initialName = '',
  initialSurname = '',
  initialEmail = '',
  initialMessage = '',
}: FormContactProps) {
  const [name, setName] = useState(initialName)
  const [surname, setSurname] = useState(initialSurname)
  const [email, setEmail] = useState(initialEmail)
  const [message, setMessageBody] = useState(initialMessage)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [banner, setBanner] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !isValidEmail(email) || !message.trim()) {
      setStatus('error')
      setBanner('Name, valid email, and message are required.')
      return
    }
    setStatus('success')
    setBanner(`Thanks ${name.trim()} - we’ll reply to ${email.trim()}.`)
  }

  return (
    <form className="sds-form" onSubmit={onSubmit} noValidate>
      <InputField
        label={nameLabel}
        autoComplete="given-name"
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          setStatus('idle')
        }}
        placeholder="Jane"
      />
      <InputField
        label={surnameLabel}
        autoComplete="family-name"
        value={surname}
        onChange={(e) => {
          setSurname(e.target.value)
          setStatus('idle')
        }}
        placeholder="Doe"
      />
      <InputField
        label={emailLabel}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setStatus('idle')
        }}
        placeholder="you@example.com"
      />
      <TextareaField
        label={messageLabel}
        value={message}
        onChange={(e) => {
          setMessageBody(e.target.value)
          setStatus('idle')
        }}
        placeholder="How can we help?"
      />
      <ButtonGroup align="justify">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </ButtonGroup>
      <FormStatusBanner status={status} message={banner} />
    </form>
  )
}

export type FormShippingProps = {
  title?: string
  description?: string
  nameLabel?: string
  locationLabel?: string
  noteLabel?: string
  termsLabel?: string
  submitLabel?: string
  initialName?: string
  initialLocation?: string
  initialNote?: string
  initialTerms?: boolean
}

/** Form Shipping - Figma `197:23153` */
export function FormShipping({
  title = 'Shipping information',
  description = 'We ship within 2 working days',
  nameLabel = 'Full Name',
  locationLabel = 'Location',
  noteLabel = 'Delivery note',
  termsLabel = 'I accept the terms',
  submitLabel = 'Save shipping information',
  initialName = '',
  initialLocation = 'us',
  initialNote = '',
  initialTerms = false,
}: FormShippingProps) {
  const [name, setName] = useState(initialName)
  const [location, setLocation] = useState(initialLocation)
  const [note, setNote] = useState(initialNote)
  const [terms, setTerms] = useState(initialTerms)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !terms) {
      setStatus('error')
      setMessage(!terms ? 'Accept the terms to continue.' : 'Full name is required.')
      return
    }
    setStatus('success')
    setMessage(`Shipping saved for ${name.trim()} (${location.toUpperCase()}).`)
  }

  return (
    <form className="sds-form" onSubmit={onSubmit} noValidate>
      <div className="sds-form__legend">
        <h3 className="sds-form__legend-title">{title}</h3>
        <p className="sds-form__legend-body">{description}</p>
      </div>
      <InputField
        label={nameLabel}
        autoComplete="name"
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          setStatus('idle')
        }}
        placeholder="Full name"
      />
      <SelectField
        label={locationLabel}
        value={location}
        onChange={(e) => {
          setLocation(e.target.value)
          setStatus('idle')
        }}
      >
        <option value="us">United States</option>
        <option value="ca">Canada</option>
        <option value="uk">United Kingdom</option>
      </SelectField>
      <TextareaField
        label={noteLabel}
        value={note}
        onChange={(e) => {
          setNote(e.target.value)
          setStatus('idle')
        }}
        placeholder="Gate code, apartment, etc."
      />
      <CheckboxField
        label={termsLabel}
        description="Read our T&Cs"
        showDescription
        valueType={terms ? 'checked' : 'unchecked'}
        onChange={(e) => {
          setTerms(e.target.checked)
          setStatus('idle')
        }}
      />
      <ButtonGroup align="justify">
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </ButtonGroup>
      <FormStatusBanner status={status} message={message} />
    </form>
  )
}

export type FormForgotPasswordProps = {
  emailLabel?: string
  cancelLabel?: string
  submitLabel?: string
  initialEmail?: string
  onCancel?: () => void
}

/** Form Forgot Password - Figma `197:19744` */
export function FormForgotPassword({
  emailLabel = 'Email',
  cancelLabel = 'Cancel',
  submitLabel = 'Reset Password',
  initialEmail = '',
  onCancel,
}: FormForgotPasswordProps) {
  const [email, setEmail] = useState(initialEmail)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    const emailOk = isValidEmail(email)
    setEmailError(!emailOk)
    if (!emailOk) {
      setStatus('error')
      setMessage('Enter a valid email address.')
      return
    }
    setStatus('success')
    setMessage(`Reset link sent to ${email.trim()}.`)
  }

  return (
    <form className="sds-form" onSubmit={onSubmit} noValidate>
      <InputField
        label={emailLabel}
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value)
          setEmailError(false)
          setStatus('idle')
        }}
        showError={emailError}
        error="Enter a valid email"
        placeholder="you@example.com"
      />
      <ButtonGroup align="center">
        <Button
          type="button"
          variant="subtle"
          onClick={() => {
            setEmail('')
            setStatus('idle')
            setMessage('')
            onCancel?.()
          }}
        >
          {cancelLabel}
        </Button>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </ButtonGroup>
      <FormStatusBanner status={status} message={message} />
    </form>
  )
}
