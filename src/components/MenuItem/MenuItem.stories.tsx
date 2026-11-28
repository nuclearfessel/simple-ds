import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { MenuItem } from './MenuItem'

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5l2.2 4.6 5.1.7-3.7 3.6.9 5.1L12 15.9 7.5 17.5l.9-5.1-3.7-3.6 5.1-.7L12 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const meta = {
  title: 'Components/MenuItem',
  component: MenuItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Row in a menu popover with optional icon, description, and shortcut. States Default / Hover / Disabled. Figma `9762:743`.',
      },
    },
  },
  args: {
    label: 'Menu Label',
    description: 'Menu description.',
    shortcut: '⇧A',
    icon: <StarIcon />,
    disabled: false,
    type: 'button',
  },
  argTypes: {
    icon: { control: false },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
  },
  decorators: [
    (Story) => (
      <div role="menu" aria-label="Menu demo">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MenuItem>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Minimal: Story = {
  args: {
    description: undefined,
    shortcut: undefined,
    icon: undefined,
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('menuitem', { name: /Menu Label/ })).toBeDisabled()
  },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const item = canvas.getByRole('menuitem', { name: /Menu Label/ })
    await userEvent.tab()
    await expect(item).toHaveFocus()
  },
}