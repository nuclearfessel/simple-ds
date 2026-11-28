import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  HeroActions,
  HeroBasic,
  HeroForm,
  HeroImage,
  HeroNewsletter,
} from './SectionPatterns'

const meta = {
  title: 'Sections/Heroes',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Opening page bands (basic, actions, newsletter, form, image). Use Controls for copy and CTAs; keep defaults sentence case.',
      },
    },
  },
} satisfies Meta

export default meta

export const Basic: StoryObj<typeof HeroBasic> = {
  name: 'Hero Basic',
  render: (args) => <HeroBasic {...args} />,
  args: {
    title: 'Title',
    subtitle: 'Subtitle',
  },
}

export const Actions: StoryObj<typeof HeroActions> = {
  name: 'Hero Actions',
  render: (args) => <HeroActions {...args} />,
  args: {
    title: 'Title',
    subtitle: 'Subtitle',
    primaryLabel: 'Button',
    secondaryLabel: 'Button',
  },
}

export const Newsletter: StoryObj<typeof HeroNewsletter> = {
  name: 'Hero Newsletter',
  render: (args) => <HeroNewsletter {...args} />,
  args: {
    title: 'Title',
    subtitle: 'Subtitle',
    placeholder: 'you@example.com',
    submitLabel: 'Submit',
  },
}

export const Form: StoryObj<typeof HeroForm> = {
  name: 'Hero Form',
  render: (args) => <HeroForm {...args} />,
  args: {
    title: 'Title',
    subtitle: 'Subtitle supporting the primary form action on this hero.',
    submitLabel: 'Submit',
  },
}

export const Image: StoryObj<typeof HeroImage> = {
  name: 'Hero Image',
  render: (args) => <HeroImage {...args} />,
  args: {
    title: 'Title',
    subtitle: 'Subtitle',
    primaryLabel: 'Button',
    secondaryLabel: 'Button',
    mediaLabel: 'Product preview',
  },
}
