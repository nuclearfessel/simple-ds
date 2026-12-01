import { useId, useState } from 'react'
import { Button } from '../Button'
import { IconButton } from '../IconButton'
import './Header.css'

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

  const authButtons = (
    <>
      <Button size="small" variant="subtle" className="sds-header__auth">
        {signInLabel}
      </Button>
      <Button size="small" variant="primary" className="sds-header__auth">
        {signUpLabel}
      </Button>
    </>
  )

  return (
    <header
      className={['sds-header', open && 'sds-header--open', className].filter(Boolean).join(' ')}
    >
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
        <div className="sds-header__actions sds-header__actions--bar">{authButtons}</div>
        <IconButton
          className="sds-header__menu-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls={navId}
          variant="subtle"
          size={open ? 'medium' : 'small'}
          iconName={open ? 'X' : 'Menu'}
          onClick={() => setOpen((v) => !v)}
        />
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
      <div className="sds-header__actions sds-header__actions--drawer">{authButtons}</div>
    </header>
  )
}

export default Header
