import type { LucideProps } from 'lucide-react'
import {
  CatalogIcon,
  DEFAULT_CARD_ICON,
  type IconName,
} from './CatalogIcon'

export {
  CatalogIcon,
  ICON_NAMES,
  resolveIconName,
  DEFAULT_CARD_ICON as DEFAULT_ICON,
  type IconName,
} from './CatalogIcon'

export type IconsProps = {
  name?: IconName
  size?: number
  strokeWidth?: number
  className?: string
} & Omit<LucideProps, 'name' | 'size' | 'strokeWidth' | 'ref'>

/**
 * Icon catalog entry point — Figma Composition guide stub `3051:11902`.
 * Per-glyph components live on Foundations → Icons; render them here via CatalogIcon.
 */
export function Icons({
  name = DEFAULT_CARD_ICON,
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconsProps) {
  return <CatalogIcon name={name} size={size} strokeWidth={strokeWidth} {...rest} />
}

export type CatalogIconProps = IconsProps
