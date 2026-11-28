import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import {
  MenuItem,
  MENU_ITEM_ICON_NAMES,
  DEFAULT_MENU_ITEM_ICON,
} from './MenuItem'

const meta = {
  title: 'Components/MenuItem',
  component: MenuItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Row in a menu popover. Use **hasIcon** / **hasDescription** / **hasShortcut** toggles and **iconName** for the Icons catalog. Figma `9762:743`.',
      },
    },
    controls: {
      include: [
        'label',
        'description',
        'shortcut',
        'hasIcon',
        'iconName',
        'hasDescription',
        'hasShortcut',
        'disabled',
      ],
    },
  },
  args: {
    label: 'Menu Label',
    description: 'Menu description.',
    shortcut: '⇧A',
    hasIcon: true,
    hasDescription: true,
    hasShortcut: true,
    iconName: DEFAULT_MENU_ITEM_ICON,
    disabled: false,
    type: 'button' as const,
  },
  argTypes: {
    label: { control: { type: 'text' } },
    description: { control: { type: 'text' } },
    shortcut: { control: { type: 'text' } },
    hasIcon: {
      control: { type: 'boolean' },
      table: { category: 'Icon' },
    },
    iconName: {
      control: { type: 'select' },
      options: [...MENU_ITEM_ICON_NAMES],
      table: { category: 'Icon' },
    },
    hasDescription: { control: { type: 'boolean' } },
    hasShortcut: { control: { type: 'boolean' } },
    disabled: { control: { type: 'boolean' } },
    icon: { table: { disable: true }, control: false },
    type: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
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
    hasDescription: false,
    hasShortcut: false,
    hasIcon: false,
    description: '',
    shortcut: '',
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
