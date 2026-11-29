import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconographyCatalog } from './IconographyCatalog'

const meta = {
  title: 'Foundations/Iconography',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        component:
          'Foundational glyph set — 287 names mirrored from Foundations → Icons (Figma sizes 16–48). Pick a size, then click a glyph to copy its Lucide SVG. Icon box-size tokens live under Stroke & icon.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Catalog: Story = {
  parameters: {
    controls: { disable: true },
  },
  render: () => <IconographyCatalog />,
}
