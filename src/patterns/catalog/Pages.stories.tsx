import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageAccordion, PageNewsletter, PageProduct, PageProductResults } from '../sections/SectionPatterns'

const meta = {
  title: 'Patterns/Pages',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta

export default meta

export const Newsletter: StoryObj<typeof PageNewsletter> = {
  name: 'Page Newsletter',
  render: (args) => <PageNewsletter {...args} />,
}

export const AccordionFaq: StoryObj<typeof PageAccordion> = {
  name: 'Page Accordion',
  render: (args) => <PageAccordion {...args} />,
}

export const Product: StoryObj<typeof PageProduct> = {
  name: 'Page Product',
  render: (args) => <PageProduct {...args} />,
}

export const ProductResults: StoryObj<typeof PageProductResults> = {
  name: 'Page Product Results',
  render: (args) => <PageProductResults {...args} />,
}
