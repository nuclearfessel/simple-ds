import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  FormContact,
  FormForgotPassword,
  FormLogIn,
  FormNewsletter,
  FormRegister,
  FormShipping,
} from '../forms/FormPatterns'

/**
 * Pattern masters from Figma Patterns → Forms patterns.
 * Recipes/Forms stories are the Recipes-page gallery demos of the same code.
 */
const meta = {
  title: 'Patterns/Forms',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Published form pattern masters (Figma Patterns page). Same React modules as Recipes/Forms.',
      },
    },
  },
} satisfies Meta

export default meta

export const Register: StoryObj<typeof FormRegister> = {
  name: 'Form Register',
  render: (args) => <FormRegister {...args} />,
}

export const LogIn: StoryObj<typeof FormLogIn> = {
  name: 'Form Log In',
  render: (args) => <FormLogIn {...args} />,
}

export const Newsletter: StoryObj<typeof FormNewsletter> = {
  name: 'Form Newsletter',
  render: (args) => <FormNewsletter {...args} />,
}

export const Contact: StoryObj<typeof FormContact> = {
  name: 'Form Contact',
  render: (args) => <FormContact {...args} />,
}

export const Shipping: StoryObj<typeof FormShipping> = {
  name: 'Form Shipping',
  render: (args) => <FormShipping {...args} />,
}

export const ForgotPassword: StoryObj<typeof FormForgotPassword> = {
  name: 'Form Forgot Password',
  render: (args) => <FormForgotPassword {...args} />,
}
