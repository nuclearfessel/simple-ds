import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardGridIcon } from './SectionPatterns'

const meta = {
  title: 'Sections/Card grids',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Card grid section patterns from Figma Sections → Card Grid Sections. Icon grid published first; image/pricing/testimonial grids can follow.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const CardGridIconStory: Story = {
  name: 'Card Grid Icon',
  render: () => <CardGridIcon />,
}
