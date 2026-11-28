import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  IconButton,
  ICON_BUTTON_ICON_NAMES,
  DEFAULT_ICON_BUTTON_ICON,
} from './IconButton'

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Icon-only actions. Use **iconName** for the Icons catalog (Figma `Icon` INSTANCE_SWAP). Always pass `aria-label`. Figma `11:11508`.',
      },
    },
    controls: {
      include: ['aria-label', 'iconName', 'variant', 'size', 'disabled', 'type'],
    },
  },
  args: {
    'aria-label': 'Add',
    iconName: DEFAULT_ICON_BUTTON_ICON,
    variant: 'primary' as const,
    size: 'medium' as const,
    disabled: false,
    type: 'button' as const,
    onClick: fn(),
  },
  argTypes: {
    'aria-label': { control: { type: 'text' } },
    iconName: {
      name: 'iconName',
      description: 'Figma Icon — Icons catalog (INSTANCE_SWAP)',
      control: { type: 'select' },
      options: [...ICON_BUTTON_ICON_NAMES],
      table: { category: 'Icon' },
    },
    variant: {
      control: { type: 'select' },
      options: ['primary', 'neutral', 'subtle'],
    },
    size: { control: { type: 'select' }, options: ['medium', 'small'] },
    disabled: { control: { type: 'boolean' } },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
    },
    icon: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
  },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Neutral: Story = { args: { variant: 'neutral' } }
export const Subtle: Story = { args: { variant: 'subtle' } }
export const Small: Story = { args: { size: 'small' } }
export const Disabled: Story = { args: { disabled: true } }
export const Plus: Story = {
  args: { iconName: 'Plus', 'aria-label': 'Add item' },
}
