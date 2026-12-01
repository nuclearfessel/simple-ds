import type { Meta, StoryObj } from '@storybook/react-vite'
import { Header } from './Header'

const meta = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Site header with navigation and mobile menu. Figma set `2287:22651`.',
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

/** Mobile open variant — use with narrow viewport / responsive preview. */
export const MobileOpen: Story = {
  args: {
    defaultOpen: true,
  },
  parameters: {
    viewport: { defaultViewport: 'mobile1' },
  },
}