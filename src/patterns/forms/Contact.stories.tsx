import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormContact } from './FormPatterns'

const meta = {
  title: 'Recipes/Forms/Contact',
  component: FormContact,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Contact message: name, surname, email, message, and actions. Submit to validate; Controls edit labels and seed values.',
      },
    },
  },
} satisfies Meta<typeof FormContact>

export default meta

type Story = StoryObj<typeof FormContact>

export const Contact: Story = {
  name: 'Contact',
  render: (args) => <FormContact key={JSON.stringify(args)} {...args} />,
  args: {
    nameLabel: 'Name',
    surnameLabel: 'Surname',
    emailLabel: 'Email',
    messageLabel: 'Message',
    submitLabel: 'Submit',
    initialName: '',
    initialSurname: '',
    initialEmail: '',
    initialMessage: '',
  },
}
