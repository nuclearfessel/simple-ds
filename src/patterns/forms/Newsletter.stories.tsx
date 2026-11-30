import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormNewsletter } from './FormPatterns'

const meta = {
  title: 'Recipes/Forms/Newsletter',
  component: FormNewsletter,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Inline email capture for newsletters and marketing bands. Submit to validate; Controls edit copy and seed values.',
      },
    },
  },
} satisfies Meta<typeof FormNewsletter>

export default meta

type Story = StoryObj<typeof FormNewsletter>

export const Newsletter: Story = {
  name: 'Newsletter',
  render: (args) => <FormNewsletter key={JSON.stringify(args)} {...args} />,
  args: {
    placeholder: 'you@example.com',
    submitLabel: 'Submit',
    initialEmail: '',
  },
}
