import { useId, useState } from 'react'
import { Button } from '../Button'
import { IconButton } from '../IconButton'
import './Header.css'

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export type HeaderProps = {
  brand?: string
  navItems?: string[]
  signInLabel?: string
  signUpLabel?: string
  defaultOpen?: boolean
  className?: string
}

/** Header - Figma component set `2287:22651` (Desktop Default `7717:3642`) */
export function Header({
  brand = 'Simple DS',
  navItems = ['Products', 'Solutions', 'Community', 'Resources', 'Pricing', 'Contact'],
  signInLabel = 'Sign in',
  signUpLabel = 'Sign up',
  defaultOpen = false,
  className,
}: HeaderProps) {
  const [open, setOpen] = useState(defaultOpen)
  const [active, setActive] = useState(navItems[0] ?? '')
  const navId = useId()

  return (
    <header className={['sds-header', open && 'sds-header--open', className].filter(Boolean).join(' ')}>
      <div className="sds-header__bar">
        <p className="sds-header__brand">{brand}</p>
        <nav className="sds-header__nav sds-header__nav--desktop" aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className={active === item ? 'is-active' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive(item)
                  }}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sds-header__actions">
          <Button size="small" variant="subtle">
            {signInLabel}
          </Button>
          <Button size="small" variant="primary">
            {signUpLabel}
          </Button>
          <IconButton
            className="sds-header__menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls={navId}
            variant="subtle"
            icon={open ? <CloseIcon /> : <MenuIcon />}
            onClick={() => setOpen((v) => !v)}
          />
        </div>
      </div>
      <nav id={navId} className="sds-header__nav sds-header__nav--mobile" aria-label="Mobile">
        <ul>
          {navItems.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className={active === item ? 'is-active' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  setActive(item)
                  setOpen(false)
                }}
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Header