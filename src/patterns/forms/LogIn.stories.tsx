import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormLogIn } from './FormPatterns'

const meta = {
  title: 'Recipes/Forms/Log In',
  component: FormLogIn,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Sign-in: email, password, submit, and a forgot-password link. Submit to validate; Controls edit labels and seed values.',
      },
    },
  },
} satisfies Meta<typeof FormLogIn>

export default meta

type Story = StoryObj<typeof FormLogIn>

export const LogIn: Story = {
  name: 'Log In',
  render: (args) => <FormLogIn key={JSON.stringify(args)} {...args} />,
  args: {
    emailLabel: 'Email',
    passwordLabel: 'Password',
    submitLabel: 'Sign In',
    forgotLabel: 'Forgot password?',
    initialEmail: '',
    initialPassword: '',
  },
}
