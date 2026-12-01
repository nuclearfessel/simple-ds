import { tokens } from '../styles/generated/tokens'

export const primitivePalettes = {
  Brand: tokens.Brand,
  Gray: tokens.Gray,
  Slate: tokens.Slate,
  White: tokens.White,
  Black: tokens.Black,
  Green: tokens.Green,
  Red: tokens.Red,
  Yellow: tokens.Yellow,
  Blue: tokens.Blue,
  Pink: tokens.Pink,
} as const

export const spaceScale = Object.entries(tokens.Space)
  .map(([key, value]) => {
    const cssKey = key.toLowerCase().replace(/\s+/g, '-')
    return {
      name: `space-${cssKey}`,
      cssVar: `--space-${cssKey}`,
      value,
      sort: Number.parseFloat(String(value)) || 0,
    }
  })
  .filter((item) => !item.name.includes('negative'))
  .sort((a, b) => a.sort - b.sort)

export const radiusScale = Object.entries(tokens.Radius).map(([key, value]) => {
  const cssKey = key.toLowerCase()
  return {
    name: `radius-${cssKey}`,
    cssVar: `--radius-${cssKey}`,
    value,
  }
})

export const strokeScale = Object.entries(tokens.Stroke).map(([key, value]) => {
  const cssKey = key.toLowerCase().replace(/\s+/g, '-')
  return {
    name: `stroke-${cssKey}`,
    cssVar: `--stroke-${cssKey}`,
    value,
  }
})

export const iconSizes = Object.entries(tokens.Icon)
  .filter(([, value]) => typeof value === 'string')
  .map(([key, value]) => {
    const cssKey = key.toLowerCase()
    return {
      name: `icon-${cssKey}`,
      cssVar: `--icon-${cssKey}`,
      value: String(value),
    }
  })

export const typeFamilies = [
  { name: 'family-sans', cssVar: '--family-sans', value: tokens.Family.Sans },
  { name: 'family-serif', cssVar: '--family-serif', value: tokens.Family.Serif },
  { name: 'family-mono', cssVar: '--family-mono', value: tokens.Family.Mono },
]

export const typeScale = Array.from({ length: 10 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0')
  const value = tokens.Scale[n as keyof typeof tokens.Scale]
  return {
    name: `scale-${n}`,
    cssVar: `--scale-${n}`,
    value: String(value),
  }
})

export const typeWeights = [
  ['thin', tokens.Weight.Thin],
  ['extra-light', tokens.Weight['Extra Light']],
  ['light', tokens.Weight.Light],
  ['regular', tokens.Weight.Regular],
  ['medium', tokens.Weight.Medium],
  ['semibold', tokens.Weight.Semibold],
  ['bold', tokens.Weight.Bold],
  ['extra-bold', tokens.Weight['Extra Bold']],
  ['black', tokens.Weight.Black],
].map(([name, value]) => ({
  name: `weight-${name}`,
  cssVar: `--weight-${name}`,
  value: String(value),
}))

/** Semantic CSS variable stems used by components (theme-aware). Tier 2. */
export const semanticGroups = {
  Background: [
    'background-default',
    'background-default-secondary-default',
    'background-default-tertiary-default',
    'background-disabled-default',
  ],
  Surface: [
    'surface-brand-default',
    'surface-brand-secondary-default',
    'surface-brand-tertiary-default',
    'surface-neutral-default',
    'surface-neutral-tertiary-default',
    'surface-positive-default',
    'surface-warning-default',
    'surface-danger-default',
  ],
  Text: [
    'text-default-default',
    'text-default-secondary',
    'text-default-tertiary',
    'text-brand-default',
    'text-brand-on-fill',
    'text-neutral-default',
    'text-positive-default',
    'text-warning-default',
    'text-danger-default',
    'text-disabled-on-fill',
  ],
  Border: [
    'border-default-default',
    'border-default-secondary',
    'border-brand-default',
    'border-neutral-secondary',
    'border-danger-default',
    'border-disabled-default',
  ],
} as const

export function paletteToSwatches(paletteName: string, ramp: Record<string, string>) {
  const cssName = paletteName.toLowerCase()
  return Object.entries(ramp).map(([step, value]) => ({
    name: `${cssName}-${step}`,
    cssVar: `--${cssName}-${step}`,
    value,
  }))
}
