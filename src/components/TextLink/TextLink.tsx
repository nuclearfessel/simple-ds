import type { AnchorHTMLAttributes, ReactNode } from 'react'
import './TextLink.css'

export type TextLinkProps = {
  children?: ReactNode
  label?: string
} & AnchorHTMLAttributes<HTMLAnchorElement>

/** Text Link - Figma `2087:8483` */
export function TextLink({
  children,
  label = 'Link',
  className,
  href = '#',
  ...rest
}: TextLinkProps) {
  return (
    <a className={['sds-text-link', className].filter(Boolean).join(' ')} href={href} {...rest}>
      {children ?? label}
    </a>
  )
}

export default TextLink
