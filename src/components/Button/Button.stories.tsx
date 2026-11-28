import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Button } from './Button'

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
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Primary product actions. Use Primary for the main next step, Neutral for secondary, Subtle for low-emphasis. Sizes Medium / Small. Figma `4185:3778`.',
      },
    },
  },
  args: {
    label: 'Button',
    variant: 'primary',
    size: 'medium',
    disabled: false,
    type: 'button',
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'neutral', 'subtle'],
    },
    size: {
      control: 'select',
      options: ['medium', 'small'],
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
    iconStart: { control: false },
    iconEnd: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}

export const Neutral: Story = {
  args: { variant: 'neutral' },
}

export const Subtle: Story = {
  args: { variant: 'subtle' },
}

export const Small: Story = {
  args: { size: 'small' },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Button' })
    await expect(button).toBeDisabled()
  },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByRole('button', { name: 'Button' })
    await userEvent.tab()
    await expect(button).toHaveFocus()
  },
}

export const WithIconStart: Story = {
  args: {
    label: 'Start',
    iconStart: <StarIcon />,
  },
}

export const WithIconEnd: Story = {
  args: {
    label: 'End',
    variant: 'neutral',
    iconEnd: <StarIcon />,
  },
}

export const WithIcons: Story = {
  args: {
    label: 'Both',
    variant: 'subtle',
    iconStart: <StarIcon />,
    iconEnd: <StarIcon />,
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="sds-row">
      <Button variant="primary">Primary</Button>
      <Button variant="neutral">Neutral</Button>
      <Button variant="subtle">Subtle</Button>
      <Button variant="primary" size="small">
        Small
      </Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
      <Button variant="primary" iconStart={<StarIcon />}>
        Icon
      </Button>
    </div>
  ),
}
