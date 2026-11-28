import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Search } from './Search'

const meta = {
  title: 'Components/Search',
  component: Search,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Pill-shaped search field. **defaultValue** maps to Figma Value; empty + placeholder maps to Value Type=Placeholder. Figma `2236:14989`.',
      },
    },
    layout: 'padded',
    controls: {
      include: ['defaultValue', 'placeholder', 'disabled'],
    },
  },
  args: {
    placeholder: 'Search',
    defaultValue: '',
    disabled: false,
  },
  argTypes: {
    defaultValue: {
      name: 'defaultValue',
      description: 'Figma Value (empty = Placeholder type)',
      control: { type: 'text' },
    },
    placeholder: { control: { type: 'text' } },
    disabled: { control: { type: 'boolean' } },
    type: { control: false },
    className: { table: { disable: true }, control: false },
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 320px)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Search>

export default meta
type Story = StoryObj<typeof meta>

export const Placeholder: Story = {}

export const Filled: Story = {
  args: { defaultValue: 'Query' },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('searchbox')
    await expect(input).toBeDisabled()
  },
}

export const DisabledPlaceholder: Story = {
  args: { disabled: true, placeholder: 'Search' },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    const input = canvas.getByRole('searchbox')
    await expect(input).toHaveFocus()
  },
}
