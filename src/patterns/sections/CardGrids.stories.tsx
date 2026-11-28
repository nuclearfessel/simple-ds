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
          'Feature / content grids. Icon grid published first — use for equal-weight cards under a short heading.',
      },
    },
  },
} satisfies Meta

export default meta

export const Icon: StoryObj<typeof CardGridIcon> = {
  name: 'Card Grid Icon',
  render: (args) => <CardGridIcon {...args} />,
  args: {
    title: 'Heading',
    subtitle: 'Subheading',
    showSecondaryAction: true,
  },
  argTypes: {
    showSecondaryAction: { control: 'boolean' },
    cards: { control: 'object' },
  },
}
