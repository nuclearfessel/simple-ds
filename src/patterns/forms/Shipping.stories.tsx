import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormShipping } from './FormPatterns'

const meta = {
  title: 'Recipes/Forms/Shipping',
  component: FormShipping,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Delivery details: name, location, note, terms, and save actions. Submit to validate; Controls edit labels and seed values.',
      },
    },
  },
} satisfies Meta<typeof FormShipping>

export default meta

type Story = StoryObj<typeof FormShipping>

export const Shipping: Story = {
  name: 'Shipping',
  render: (args) => <FormShipping key={JSON.stringify(args)} {...args} />,
  args: {
    title: 'Shipping information',
    description: 'We ship within 2 working days',
    nameLabel: 'Full Name',
    locationLabel: 'Location',
    noteLabel: 'Delivery note',
    termsLabel: 'I accept the terms',
    submitLabel: 'Save shipping information',
    initialName: '',
    initialLocation: 'us',
    initialNote: '',
    initialTerms: false,
  },
  argTypes: {
    initialLocation: {
      control: 'select',
      options: ['us', 'ca', 'uk'],
    },
    initialTerms: { control: 'boolean' },
  },
}
