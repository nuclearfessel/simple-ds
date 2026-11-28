import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Tabs } from './Tabs'

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Tab list with selectable panels (`tablist` / `tab` / `tabpanel`). Figma `3729:13362`.',
      },
    },
  },
  args: {
    defaultSelectedIndex: 0,
    items: [
      { label: 'Overview', panel: 'Overview content for the current project.' },
      { label: 'Details', panel: 'Detailed metadata and settings.' },
      { label: 'Activity', panel: 'Recent events and audit trail.' },
    ],
  },
  argTypes: {
    onSelectedIndexChange: { control: false },
  },
} satisfies Meta<typeof Tabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SecondSelected: Story = {
  args: { defaultSelectedIndex: 1 },
}

export const Controlled: Story = {
  args: { selectedIndex: 2 },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    const selected = canvas.getByRole('tab', { selected: true })
    await expect(selected).toHaveFocus()
  },
}