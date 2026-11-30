import type { Meta, StoryObj } from '@storybook/react-vite'
import { FormForgotPassword } from './FormPatterns'

const meta = {
  title: 'Recipes/Forms/Forgot Password',
  component: FormForgotPassword,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Password reset start: email plus cancel / reset actions. Submit to validate; Controls edit labels and seed values.',
      },
    },
  },
} satisfies Meta<typeof FormForgotPassword>

export default meta

type Story = StoryObj<typeof FormForgotPassword>

export const ForgotPassword: Story = {
  name: 'Forgot Password',
  render: (args) => <FormForgotPassword key={JSON.stringify(args)} {...args} />,
  args: {
    emailLabel: 'Email',
    cancelLabel: 'Cancel',
    submitLabel: 'Reset Password',
    initialEmail: '',
  },
}
