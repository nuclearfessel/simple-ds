import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  ButtonDanger,
  BUTTON_DANGER_ICON_NAMES,
  DEFAULT_BUTTON_ICON_END,
  DEFAULT_BUTTON_ICON_START,
} from './ButtonDanger'

const meta = {
  title: 'Components/ButtonDanger',
  component: ButtonDanger,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Destructive actions. Use **hasIconStart** / **hasIconEnd** and **iconStartName** / **iconEndName** for the Icons catalog (Figma `185:852`).',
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
    label: 'Delete',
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
    variant: { control: { type: 'select' }, options: ['primary', 'subtle'] },
    size: { control: { type: 'select' }, options: ['medium', 'small'] },
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
    },
    disabled: { control: { type: 'boolean' } },
    hasIconStart: {
      control: { type: 'boolean' },
      table: { category: 'Icon' },
    },
    iconStartName: {
      control: { type: 'select' },
      options: [...BUTTON_DANGER_ICON_NAMES],
      table: { category: 'Icon' },
    },
    hasIconEnd: {
      control: { type: 'boolean' },
      table: { category: 'Icon' },
    },
    iconEndName: {
      control: { type: 'select' },
      options: [...BUTTON_DANGER_ICON_NAMES],
      table: { category: 'Icon' },
    },
    iconStart: { table: { disable: true }, control: false },
    iconEnd: { table: { disable: true }, control: false },
    children: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
  },
} satisfies Meta<typeof ButtonDanger>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Subtle: Story = { args: { variant: 'subtle' } }
export const Small: Story = { args: { size: 'small' } }
export const Disabled: Story = { args: { disabled: true } }
export const WithIconStart: Story = {
  args: { hasIconStart: true, iconStartName: 'Alert triangle', label: 'Delete' },
}
export const WithIcons: Story = {
  args: {
    hasIconStart: true,
    hasIconEnd: true,
    iconStartName: 'Alert triangle',
    iconEndName: 'X',
  },
}
