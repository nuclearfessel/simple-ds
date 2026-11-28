import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  FormContact,
  FormForgotPassword,
  FormLogIn,
  FormNewsletter,
  FormRegister,
  FormShipping,
} from './FormPatterns'

const meta = {
  title: 'Forms',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Form patterns from the Figma Forms page. Built from SDS field and button components.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Register: Story = {
  name: 'Register',
  render: () => <FormRegister />,
  parameters: {
    docs: { description: { story: 'Figma Form Register `197:19742`.' } },
  },
}

export const LogIn: Story = {
  name: 'Log In',
  render: () => <FormLogIn />,
  parameters: {
    docs: { description: { story: 'Figma Form Log In `197:19740`.' } },
  },
}

export const Newsletter: Story = {
  name: 'Newsletter',
  render: () => <FormNewsletter />,
  parameters: {
    docs: { description: { story: 'Figma Form Newsletter `197:19743`.' } },
  },
}

export const Contact: Story = {
  name: 'Contact',
  render: () => <FormContact />,
  parameters: {
    docs: { description: { story: 'Figma Form Contact `197:19741`.' } },
  },
}

export const Shipping: Story = {
  name: 'Shipping',
  render: () => <FormShipping />,
  parameters: {
    docs: { description: { story: 'Figma Form Shipping `197:23153`.' } },
  },
}

export const ForgotPassword: Story = {
  name: 'Forgot Password',
  render: () => <FormForgotPassword />,
  parameters: {
    docs: { description: { story: 'Figma Form Forgot Password `197:19744`.' } },
  },
}
