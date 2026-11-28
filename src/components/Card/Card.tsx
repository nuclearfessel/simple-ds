import type { ComponentType, HTMLAttributes, ReactNode } from 'react'
import * as LucideIcons from 'lucide-react'
import type { LucideProps } from 'lucide-react'
import { Button } from '../Button'
import { ButtonGroup } from '../ButtonGroup'
import {
  CARD_ICON_NAMES,
  DEFAULT_CARD_ICON,
  figmaIconNameToLucide,
  type CardIconName,
} from './cardIcons'
import './Card.css'

export type CardAssetType = 'icon' | 'image'
export type CardVariant = 'stroke' | 'default'
export type CardDirection = 'horizontal' | 'vertical'
export type { CardIconName }
export { CARD_ICON_NAMES, DEFAULT_CARD_ICON }

export type CardProps = {
  heading?: string
  body?: string
  /** Figma `Asset Type` */
  assetType?: 'icon' | 'image'
  /** Figma `Variant` — Stroke has fill + border; Default is bare */
  variant?: 'stroke' | 'default'
  /** Figma `Direction` */
  direction?: 'horizontal' | 'vertical'
  /**
   * Figma `IconTrue` — show/hide the icon when Asset Type is Icon.
   * Ignored for Asset Type=Image.
   */
  iconTrue?: boolean
  /** Figma `Icon` INSTANCE_SWAP — choose from the Icons catalog */
  iconName?: CardIconName
  /** Figma `Button` boolean */
  showButton?: boolean
  /** Escape hatch; overrides `iconName` when provided */
  icon?: ReactNode
  /** Image asset (Asset Type=Image) */
  image?: ReactNode
  buttonLabel?: string
  secondaryButtonLabel?: string
  /** Extra actions; replaces default button group when provided */
  children?: ReactNode
} & Omit<HTMLAttributes<HTMLElement>, 'children'>

function CardCatalogIcon({ name, ...rest }: { name: CardIconName } & LucideProps) {
  const lucideName = figmaIconNameToLucide(name)
  const Icon = (LucideIcons as unknown as Record<string, ComponentType<LucideProps> | undefined>)[
    lucideName
  ]
  if (!Icon) {
    const Fallback = LucideIcons.Info
    return <Fallback aria-hidden="true" {...rest} />
  }
  return <Icon aria-hidden="true" {...rest} />
}

/**
 * Card — Figma `2142:11380`
 * Axes: Asset Type × Variant × Direction
 * Props: IconTrue, Icon (swap), Button, Heading, Body
 */
export function Card({
  heading = 'Title',
  body = 'Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.',
  assetType = 'icon',
  variant = 'stroke',
  direction = 'horizontal',
  iconTrue = true,
  iconName = DEFAULT_CARD_ICON,
  showButton = true,
  icon,
  image,
  buttonLabel = 'Button',
  secondaryButtonLabel = '',
  children,
  className,
  ...rest
}: CardProps) {
  const classes = [
    'sds-card',
    `sds-card--${variant}`,
    `sds-card--${direction}`,
    `sds-card--asset-${assetType}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const showIconAsset = assetType === 'icon' && iconTrue
  const showImageAsset = assetType === 'image'

  const asset = showImageAsset
    ? (image ?? <div className="sds-card__image-placeholder" aria-hidden="true" />)
    : showIconAsset
      ? (icon ?? (
          <CardCatalogIcon
            name={CARD_ICON_NAMES.includes(iconName) ? iconName : DEFAULT_CARD_ICON}
            size={32}
            strokeWidth={1.5}
          />
        ))
      : null

  const actions =
    children ??
    (showButton ? (
      <ButtonGroup align="start">
        {secondaryButtonLabel ? (
          <Button variant="subtle" size="medium" label={secondaryButtonLabel} />
        ) : null}
        <Button variant="neutral" size="medium" label={buttonLabel} />
      </ButtonGroup>
    ) : null)

  return (
    <article className={classes} {...rest}>
      {asset ? (
        <div
          className="sds-card__asset"
          aria-hidden={assetType === 'icon' ? true : undefined}
        >
          {asset}
        </div>
      ) : null}
      <div className="sds-card__body">
        <div className="sds-card__text">
          {heading ? <h3 className="sds-card__heading">{heading}</h3> : null}
          {body ? <p className="sds-card__copy">{body}</p> : null}
        </div>
        {actions ? <div className="sds-card__actions">{actions}</div> : null}
      </div>
    </article>
  )
}

export default Card
