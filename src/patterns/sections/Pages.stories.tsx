import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageAccordion, PageNewsletter } from './SectionPatterns'

const meta = {
  title: 'Sections/Pages',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Page section patterns from Figma Sections → Page Sections.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const PageNewsletterStory: Story = {
  name: 'Page Newsletter',
  render: () => <PageNewsletter />,
}
export const PageAccordionStory: Story = {
  name: 'Page Accordion',
  render: () => <PageAccordion />,
}
