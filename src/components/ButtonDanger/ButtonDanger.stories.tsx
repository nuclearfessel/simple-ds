import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { ButtonDanger } from './ButtonDanger'

const meta = {
  title: 'Components/ButtonDanger',
  component: ButtonDanger,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Destructive actions (delete, revoke). Prefer confirmation nearby; use Subtle when the danger action is secondary. Figma `185:852`.',
      },
    },
  },
  args: {
    label: 'Delete',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    type: 'button',
    onClick: fn(),
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'subtle'] },
    size: { control: 'select', options: ['medium', 'small'] },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
    iconStart: { control: false },
    iconEnd: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof ButtonDanger>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Subtle: Story = { args: { variant: 'subtle' } }
export const Small: Story = { args: { size: 'small' } }
export const Disabled: Story = { args: { disabled: true } }
