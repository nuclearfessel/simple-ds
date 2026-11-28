import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { PlusIcon } from '../_icons'
import { IconButton } from './IconButton'

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Icon-only actions when a text label would clutter the layout. Same variants/sizes as Button; always pass `aria-label`. Figma `11:11508`.',
      },
    },
  },
  args: {
    'aria-label': 'Add',
    icon: <PlusIcon />,
    variant: 'primary',
    size: 'medium',
    disabled: false,
    type: 'button',
    onClick: fn(),
  },
  argTypes: {
    icon: { control: false },
    variant: { control: 'select', options: ['primary', 'neutral', 'subtle'] },
    size: { control: 'select', options: ['medium', 'small'] },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
  },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Neutral: Story = { args: { variant: 'neutral' } }
export const Subtle: Story = { args: { variant: 'subtle' } }
export const Small: Story = { args: { size: 'small' } }
export const Disabled: Story = { args: { disabled: true } }
