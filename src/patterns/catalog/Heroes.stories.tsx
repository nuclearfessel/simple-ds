import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  HeroActions,
  HeroBasic,
  HeroForm,
  HeroImage,
  HeroNewsletter,
} from '../sections/SectionPatterns'

const meta = {
  title: 'Patterns/Heroes',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Published hero pattern masters from the Figma Patterns page.',
      },
    },
  },
} satisfies Meta

export default meta

export const Basic: StoryObj<typeof HeroBasic> = {
  name: 'Hero Basic',
  render: (args) => <HeroBasic {...args} />,
}

export const Actions: StoryObj<typeof HeroActions> = {
  name: 'Hero Actions',
  render: (args) => <HeroActions {...args} />,
}

export const Newsletter: StoryObj<typeof HeroNewsletter> = {
  name: 'Hero Newsletter',
  render: (args) => <HeroNewsletter {...args} />,
}

export const Form: StoryObj<typeof HeroForm> = {
  name: 'Hero Form',
  render: (args) => <HeroForm {...args} />,
}

export const Image: StoryObj<typeof HeroImage> = {
  name: 'Hero Image',
  render: (args) => <HeroImage {...args} />,
}
