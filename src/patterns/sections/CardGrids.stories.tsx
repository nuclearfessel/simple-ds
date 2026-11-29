import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CardGridIcon,
  CardGridImage,
  CardGridContentList,
  CardGridPricing,
  CardGridTestimonials,
  CardGridReviews,
} from './SectionPatterns'

const meta = {
  title: 'Sections/Card grids',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Feature / content grids composed from Card. Icon, image, pricing, testimonials, and reviews variants.',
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

export const Image: StoryObj<typeof CardGridImage> = {
  name: 'Card Grid Image',
  render: (args) => <CardGridImage {...args} />,
  args: { title: 'Heading', subtitle: 'Subheading', showSecondaryAction: true },
}

export const ContentList: StoryObj<typeof CardGridContentList> = {
  name: 'Card Grid Content List',
  render: (args) => <CardGridContentList {...args} />,
  args: { title: 'Heading', subtitle: 'Subheading' },
}

export const Pricing: StoryObj<typeof CardGridPricing> = {
  name: 'Card Grid Pricing',
  render: (args) => <CardGridPricing {...args} />,
  args: { title: 'Pricing', subtitle: 'Choose a plan' },
}

export const Testimonials: StoryObj<typeof CardGridTestimonials> = {
  name: 'Card Grid Testimonials',
  render: (args) => <CardGridTestimonials {...args} />,
  args: { title: 'Testimonials', subtitle: 'What customers say' },
}

export const Reviews: StoryObj<typeof CardGridReviews> = {
  name: 'Card Grid Reviews',
  render: (args) => <CardGridReviews {...args} />,
  args: { title: 'Reviews', subtitle: 'Ratings from recent buyers' },
}
