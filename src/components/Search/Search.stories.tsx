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
          'Pill-shaped search field with trailing search icon or clear control. Figma `2236:14989`.',
      },
    },
    layout: 'padded',
  },
  args: {
    placeholder: 'Search',
    disabled: false,
  },
  argTypes: {
    // Hardcoded to type="search" in the component.
    type: { control: false },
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