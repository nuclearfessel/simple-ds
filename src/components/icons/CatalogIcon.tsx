import type { ComponentType } from 'react'
import * as LucideIcons from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import {
  CARD_ICON_NAMES,
  DEFAULT_CARD_ICON,
  figmaIconNameToLucide,
  type CardIconName,
} from '../Card/cardIcons'

export {
  CARD_ICON_NAMES as ICON_NAMES,
  DEFAULT_CARD_ICON,
  figmaIconNameToLucide,
  type CardIconName as IconName,
}

/** Figma Button default Icon Start */
export const DEFAULT_BUTTON_ICON_START: CardIconName = 'Star'
/** Figma Button default Icon End */
export const DEFAULT_BUTTON_ICON_END: CardIconName = 'X'

export function CatalogIcon({
  name,
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: { name: CardIconName } & LucideProps) {
  const lucideName = figmaIconNameToLucide(name)
  const Icon = (LucideIcons as unknown as Record<string, ComponentType<LucideProps> | undefined>)[
    lucideName
  ]
  if (!Icon) {
    const Fallback = LucideIcons.Info
    return <Fallback aria-hidden="true" size={size} strokeWidth={strokeWidth} {...rest} />
  }
  return <Icon aria-hidden="true" size={size} strokeWidth={strokeWidth} {...rest} />
}

export function resolveIconName(
  name: CardIconName | undefined,
  fallback: CardIconName,
): CardIconName {
  if (!name) return fallback
  const bare = (
    name.includes('/') ? (name.split('/').pop() ?? name) : name
  ) as CardIconName
  return CARD_ICON_NAMES.includes(bare) ? bare : fallback
}
