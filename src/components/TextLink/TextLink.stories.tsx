import type { Meta, StoryObj } from '@storybook/react-vite'
import { TextLink } from './TextLink'

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Text Link from Figma `2087:8483`. Used in form patterns such as Log In.',
      },
    },
  },
  args: {
    label: 'Forgot password?',
    href: '#',
  },
} satisfies Meta<typeof TextLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
