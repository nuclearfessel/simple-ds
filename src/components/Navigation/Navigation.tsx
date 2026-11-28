import type { HTMLAttributes } from 'react'
import './Navigation.css'

export type NavigationDirection = 'row' | 'column'

export type NavigationLink = {
  label: string
  href: string
  current?: boolean
}

export type NavigationProps = {
  links?: NavigationLink[]
  direction?: NavigationDirection
} & Omit<HTMLAttributes<HTMLElement>, 'children'>

const defaultLinks: NavigationLink[] = [
  { label: 'Home', href: '#', current: true },
  { label: 'Products', href: '#' },
  { label: 'Pricing', href: '#' },
  { label: 'About', href: '#' },
]

/** Navigation - Figma Navigation Pill List `2194:14984` */
export function Navigation({
  links = defaultLinks,
  direction = 'row',
  className,
  ...rest
}: NavigationProps) {
  const classes = ['sds-navigation', `sds-navigation--${direction}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <nav className={classes} aria-label="Primary" {...rest}>
      <ul className="sds-navigation__list">
        {links.map((link) => (
          <li key={`${link.href}-${link.label}`}>
            <a
              className={[
                'sds-navigation__pill',
                link.current && 'sds-navigation__pill--current',
              ]
                .filter(Boolean)
                .join(' ')}
              href={link.href}
              aria-current={link.current ? 'page' : undefined}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default Navigation