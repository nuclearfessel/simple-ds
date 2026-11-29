import type { Meta, StoryObj } from '@storybook/react-vite'
import { Icons, ICON_NAMES } from './Icons'

const meta = {
  title: 'Components/Icons',
  component: Icons,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Icon catalog entry point. Figma Composition guide stub `3051:11902`; per-glyph components live in Foundations → Icons. Prefer [Foundations/Iconography](?path=/docs/foundations-iconography--docs) for the full gallery. Use `name` to pick a catalog glyph via CatalogIcon.',
      },
    },
  },
  args: {
    name: 'Star',
    size: 24,
  },
  argTypes: {
    name: {
      control: 'select',
      options: [...ICON_NAMES],
    },
    size: { control: { type: 'number', min: 12, max: 48, step: 4 } },
  },
} satisfies Meta<typeof Icons>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Large: Story = {
  args: { size: 32 },
}
