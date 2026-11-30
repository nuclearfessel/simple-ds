import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  PanelImage,
  PanelImageContent,
  PanelImageContentReverse,
  PanelImageDouble,
} from '../sections/SectionPatterns'

const meta = {
  title: 'Patterns/Panels',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta

export const ImageContent: StoryObj<typeof PanelImageContent> = {
  name: 'Panel Image Content',
  render: (args) => <PanelImageContent {...args} />,
}

export const ImageContentReverse: StoryObj<typeof PanelImageContentReverse> = {
  name: 'Panel Image Content Reverse',
  render: (args) => <PanelImageContentReverse {...args} />,
}

export const Image: StoryObj<typeof PanelImage> = {
  name: 'Panel Image',
  render: (args) => <PanelImage {...args} />,
}

export const ImageDouble: StoryObj<typeof PanelImageDouble> = {
  name: 'Panel Image Double',
  render: (args) => <PanelImageDouble {...args} />,
}
