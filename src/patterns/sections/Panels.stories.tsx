import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelImageContent, PanelImageContentReverse } from './SectionPatterns'

const meta = {
  title: 'Sections/Panels',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Panel section patterns from Figma Sections → Panel Sections.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const PanelImageContentStory: Story = {
  name: 'Panel Image Content',
  render: () => <PanelImageContent />,
}
export const PanelImageContentReverseStory: Story = {
  name: 'Panel Image Content Reverse',
  render: () => <PanelImageContentReverse />,
}
