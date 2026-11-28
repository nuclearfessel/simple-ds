import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { DatePickerField } from './DatePickerField'

const meta = {
  title: 'Components/DatePickerField',
  component: DatePickerField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Button-triggered date field paired with a hidden native date input. Figma `4300:6892`.',
      },
    },
  },
  args: {
    label: 'Label',
    showLabel: true,
    description: 'Description',
    showDescription: false,
    error: 'Error',
    showError: false,
    placeholder: 'Select a date',
    disabled: false,
  },
} satisfies Meta<typeof DatePickerField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('2026-06-01')
    return <DatePickerField {...args} value={value} onChange={(e) => setValue(e.target.value)} />
  },
}

export const Placeholder: Story = {
  render: (args) => <DatePickerField {...args} value="" onChange={() => undefined} />,
}

export const Error: Story = {
  args: { showError: true, error: 'Date is required' },
  render: (args) => <DatePickerField {...args} value="" onChange={() => undefined} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toHaveTextContent('Date is required')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <DatePickerField {...args} value="2026-01-01" onChange={() => undefined} />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Label' })).toBeDisabled()
  },
}