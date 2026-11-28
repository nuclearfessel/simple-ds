import type { Meta, StoryObj } from '@storybook/react-vite'
import { PageAccordion, PageNewsletter } from './SectionPatterns'

const meta = {
  title: 'Sections/Pages',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Mid-page modules such as newsletter capture and FAQ accordion. Compose below a hero; parents own space between bands.',
      },
    },
  },
} satisfies Meta

export default meta

export const Newsletter: StoryObj<typeof PageNewsletter> = {
  name: 'Page Newsletter',
  render: (args) => <PageNewsletter {...args} />,
  args: {
    title: 'Follow the latest trends',
    subtitle: 'With our daily newsletter',
    placeholder: 'you@example.com',
    submitLabel: 'Submit',
  },
}

export const Accordion: StoryObj<typeof PageAccordion> = {
  name: 'Page Accordion',
  render: (args) => <PageAccordion {...args} />,
  args: {
    title: 'FAQs',
    subtitle: 'Answers to common questions',
    allowMultiple: false,
    items: [
      {
        question: 'What is Simple DS?',
        answer: 'A token-driven design system for product UI.',
      },
      {
        question: 'How do themes work?',
        answer: 'Semantic tokens switch under data-theme light/dark.',
      },
      {
        question: 'Where are forms?',
        answer: 'Composed patterns live under the Forms section in Storybook.',
      },
    ],
  },
  argTypes: {
    allowMultiple: { control: 'boolean' },
    items: { control: 'object' },
  },
}
