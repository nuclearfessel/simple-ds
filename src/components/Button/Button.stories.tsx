import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  Button,
  BUTTON_ICON_NAMES,
  DEFAULT_BUTTON_ICON_END,
  DEFAULT_BUTTON_ICON_START,
} from './Button'

/**
 * Controls must be explicit: Button spreads button HTMLAttributes, so autodocs
 * otherwise floods the panel. Icon toggles + catalog match Figma Has Icon / Icon swap.
 */
const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Primary product actions. Use **hasIconStart** / **hasIconEnd** to show icons and **iconStartName** / **iconEndName** for the Icons catalog (Figma `4185:3778`).',
      },
    },
    controls: {
      include: [
        'label',
        'variant',
        'size',
        'disabled',
        'hasIconStart',
        'iconStartName',
        'hasIconEnd',
        'iconEndName',
        'type',
      ],
    },
  },
  args: {
    label: 'Button',
    variant: 'primary' as const,
    size: 'medium' as const,
    disabled: false,
    hasIconStart: false,
    hasIconEnd: false,
    iconStartName: DEFAULT_BUTTON_ICON_START,
    iconEndName: DEFAULT_BUTTON_ICON_END,
    type: 'button' as const,
    onClick: fn(),
  },
  argTypes: {
    label: { control: { type: 'text' } },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'neutral', 'subtle'],
    },
    size: {
      control: { type: 'select' },
      options: ['medium', 'small'],
    },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
    },
    disabled: { control: { type: 'boolean' } },
    hasIconStart: {
      name: 'hasIconStart',
      description: 'Figma Has Icon Start — turn the leading icon on or off',
      control: { type: 'boolean' },
      table: { category: 'Icon' },
    },
    iconStartName: {
      name: 'iconStartName',
      description: 'Figma Icon Start — Icons catalog (INSTANCE_SWAP)',
      control: { type: 'select' },
      options: [...BUTTON_ICON_NAMES],
      table: { category: 'Icon' },
    },
    hasIconEnd: {
      name: 'hasIconEnd',
      description: 'Figma Has Icon End — turn the trailing icon on or off',
      control: { type: 'boolean' },
      table: { category: 'Icon' },
    },
    iconEndName: {
      name: 'iconEndName',
      description: 'Figma Icon End — Icons catalog (INSTANCE_SWAP)',
      control: { type: 'select' },
      options: [...BUTTON_ICON_NAMES],
      table: { category: 'Icon' },
    },
    iconStart: { table: { disable: true }, control: false },
    iconEnd: { table: { disable: true }, control: false },
    children: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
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
    hasIconStart: true,
    iconStartName: 'Star',
  },
}

export const WithIconEnd: Story = {
  args: {
    label: 'End',
    variant: 'neutral',
    hasIconEnd: true,
    iconEndName: 'X',
  },
}

export const WithIcons: Story = {
  args: {
    label: 'Both',
    variant: 'subtle',
    hasIconStart: true,
    hasIconEnd: true,
    iconStartName: 'Star',
    iconEndName: 'X',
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
      <Button variant="primary" hasIconStart iconStartName="Star">
        Icon
      </Button>
    </div>
  ),
}
