import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Accordion } from './Accordion'

const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Expandable FAQ-style panels. Parent owns width (`100%`); items toggle open/closed. Figma `7753:4779` / Accordion Item `7753:4634`.',
      },
    },
    layout: 'padded',
  },
  args: {
    allowMultiple: false,
    defaultOpenIndexes: [0],
  },
  decorators: [
    (Story) => (
      <div style={{ width: 'min(100%, 640px)' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const AllowMultiple: Story = {
  args: { allowMultiple: true, defaultOpenIndexes: [0, 1] },
}

export const Collapsed: Story = {
  args: { defaultOpenIndexes: [] },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const buttons = canvas.getAllByRole('button')
    await userEvent.tab()
    await expect(buttons[0]).toHaveFocus()
  },
}

export const CustomItems: Story = {
  args: {
    items: [
      { title: 'Billing', content: 'Manage payment methods in Settings.' },
      { title: 'Shipping', content: 'Standard delivery is 3–5 business days.' },
    ],
    defaultOpenIndexes: [0],
  },
}