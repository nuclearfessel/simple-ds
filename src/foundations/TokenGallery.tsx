import type { CSSProperties, ReactNode } from 'react'
import './foundations.css'

export function DocsShell({
  intro,
  children,
}: {
  intro?: string
  children: ReactNode
}) {
  return (
    <div className="sds-docs">
      {intro ? <p className="sds-docs__intro">{intro}</p> : null}
      {children}
    </div>
  )
}

export function DocsSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="sds-docs__section">
      <h2 className="sds-docs__heading">{title}</h2>
      {children}
    </section>
  )
}

export function ColorSwatch({ name, cssVar, value }: { name: string; cssVar?: string; value?: string }) {
  const style = {
    ['--sds-swatch' as string]: cssVar ? `var(${cssVar})` : value,
  } as CSSProperties

  return (
    <div className="sds-swatch">
      <div className="sds-swatch__chip" style={style} />
      <div className="sds-swatch__meta">
        <p className="sds-swatch__name">{name}</p>
        <p className="sds-swatch__value">{cssVar ?? value}</p>
      </div>
    </div>
  )
}

export function ColorGrid({
  items,
}: {
  items: Array<{ name: string; cssVar?: string; value?: string }>
}) {
  return (
    <div className="sds-docs__grid">
      {items.map((item) => (
        <ColorSwatch key={item.name} {...item} />
      ))}
    </div>
  )
}

export function SpaceRow({ name, cssVar, value }: { name: string; cssVar: string; value: string }) {
  return (
    <div className="sds-space-row">
      <code className="sds-swatch__value">{name}</code>
      <div
        className="sds-space-row__bar"
        style={{ ['--sds-space' as string]: `var(${cssVar})` } as CSSProperties}
      />
      <span className="sds-swatch__value">{value}</span>
    </div>
  )
}

export function RadiusRow({ name, cssVar, value }: { name: string; cssVar: string; value: string }) {
  return (
    <div className="sds-radius-row">
      <code className="sds-swatch__value">{name}</code>
      <div
        className="sds-radius-row__preview"
        style={{ ['--sds-radius' as string]: `var(${cssVar})` } as CSSProperties}
      />
      <span className="sds-swatch__value">{value}</span>
    </div>
  )
}

export function TypeRow({
  label,
  sample,
  detail,
  style,
}: {
  label: string
  sample: string
  detail: string
  style: CSSProperties
}) {
  return (
    <div className="sds-type-row">
      <code className="sds-swatch__value">{label}</code>
      <p className="sds-type-row__sample" style={style}>
        {sample}
      </p>
      <span className="sds-swatch__value">{detail}</span>
    </div>
  )
}

export function MeasureRow({
  label,
  value,
  children,
}: {
  label: string
  value: string
  children: ReactNode
}) {
  return (
    <div className="sds-measure-row">
      <code className="sds-swatch__value">{label}</code>
      <div className="sds-measure-row__preview">{children}</div>
      <span className="sds-swatch__value">{value}</span>
    </div>
  )
}
