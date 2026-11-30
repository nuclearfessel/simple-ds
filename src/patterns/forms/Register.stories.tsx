import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormRegister } from './FormPatterns'

const meta = {
  title: 'Recipes/Forms/Register',
  component: FormRegister,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Account creation: email, password, terms, and submit. Submit to validate; Controls edit labels and seed values.',
      },
    },
  },
} satisfies Meta<typeof FormRegister>

export default meta

type Story = StoryObj<typeof FormRegister>

export const Register: Story = {
  name: 'Register',
  render: (args) => <FormRegister key={JSON.stringify(args)} {...args} />,
  args: {
    emailLabel: 'Email',
    passwordLabel: 'Password',
    termsLabel: 'I agree to the terms',
    submitLabel: 'Register',
    initialEmail: '',
    initialPassword: '',
    initialTerms: false,
  },
  argTypes: {
    initialTerms: { control: 'boolean' },
  },
}
