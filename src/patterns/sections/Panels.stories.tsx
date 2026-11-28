import type { Meta, StoryObj } from '@storybook/react-vite'
import { PanelImageContent, PanelImageContentReverse } from './SectionPatterns'

const meta = {
  title: 'Sections/Panels',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Image + content panels (and reverse). Use for storytelling bands where media and copy share a row.',
      },
    },
  },
} satisfies Meta

export default meta

export const ImageContent: StoryObj<typeof PanelImageContent> = {
  name: 'Panel Image Content',
  render: (args) => <PanelImageContent {...args} />,
  args: {
    title: 'Heading',
    subtitle: 'Subheading',
    body: 'Body text for your whole article or post. Use this panel to pair narrative content with a supporting image.',
    mediaLabel: 'Supporting media',
    primaryLabel: 'Learn more',
    showAction: true,
    reverse: false,
  },
  argTypes: {
    showAction: { control: 'boolean' },
    reverse: { control: 'boolean' },
  },
}

export const ImageContentReverse: StoryObj<typeof PanelImageContentReverse> = {
  name: 'Panel Image Content Reverse',
  render: (args) => <PanelImageContentReverse {...args} />,
  args: {
    title: 'Heading',
    subtitle: 'Subheading',
    body: 'Same panel pattern with media and copy reversed for layout rhythm.',
    mediaLabel: 'Supporting media',
    primaryLabel: 'Learn more',
    showAction: true,
  },
  argTypes: {
    showAction: { control: 'boolean' },
  },
}
