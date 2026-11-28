import type { Meta, StoryObj } from '@storybook/react-vite'
import { Header } from './Header'

const meta = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Site header with navigation and mobile menu. Figma composition `7717:3642`.',
      },
    },
    layout: 'fullscreen',
  },
  args: {
    brand: 'Simple DS',
    signInLabel: 'Sign in',
    signUpLabel: 'Sign up',
    defaultOpen: false,
  },
  argTypes: {
    defaultOpen: { control: 'boolean' },
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}