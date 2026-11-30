import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  CardGridContentList,
  CardGridIcon,
  CardGridImage,
  CardGridPricing,
  CardGridReviews,
  CardGridTestimonials,
} from '../sections/SectionPatterns'

const meta = {
  title: 'Patterns/Card grids',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta

export const Icon: StoryObj<typeof CardGridIcon> = {
  name: 'Card Grid Icon',
  render: (args) => <CardGridIcon {...args} />,
}

export const Image: StoryObj<typeof CardGridImage> = {
  name: 'Card Grid Image',
  render: (args) => <CardGridImage {...args} />,
}

export const ContentList: StoryObj<typeof CardGridContentList> = {
  name: 'Card Grid Content List',
  render: (args) => <CardGridContentList {...args} />,
}

export const Pricing: StoryObj<typeof CardGridPricing> = {
  name: 'Card Grid Pricing',
  render: (args) => <CardGridPricing {...args} />,
}

export const Testimonials: StoryObj<typeof CardGridTestimonials> = {
  name: 'Card Grid Testimonials',
  render: (args) => <CardGridTestimonials {...args} />,
}

export const Reviews: StoryObj<typeof CardGridReviews> = {
  name: 'Card Grid Reviews',
  render: (args) => <CardGridReviews {...args} />,
}
