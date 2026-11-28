import type { ComponentType } from 'react'
import { ButtonDemo } from './demos/ButtonDemo'

export type PlaygroundEntry = {
  id: string
  name: string
  description: string
  Demo: ComponentType
}

/** Add a demo here when a new component ships. */
export const playgroundRegistry: PlaygroundEntry[] = [
  {
    id: 'button',
    name: 'Button',
    description: 'Primary actions. Variants, sizes, icons, and disabled.',
    Demo: ButtonDemo,
  },
]
