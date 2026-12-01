import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, within, userEvent } from 'storybook/test'
import { useState } from 'react'
import { Calendar } from './Calendar'

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Month grid for picking a day or range. Pairs with DatePickerField. Figma `4333:9262`.',
      },
    },
  },
  args: {
    month: new Date(2025, 8, 1),
    value: new Date(2025, 8, 9),
    rangeEnd: new Date(2025, 8, 13),
    onSelect: fn(),
    onMonthChange: fn(),
  },
} satisfies Meta<typeof Calendar>

export default meta
type Story = StoryObj<typeof meta>

export const Range: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('group', { name: 'Calendar' })).toBeInTheDocument()
    await expect(canvas.getByLabelText('Month')).toHaveValue('8')
    await expect(canvas.getByLabelText('Year')).toHaveValue('2025')
  },
}

export const SingleDay: Story = {
  args: {
    value: new Date(2025, 8, 15),
    rangeEnd: null,
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Previous month' })).toBeDisabled()
    await expect(canvas.getByLabelText('Month')).toBeDisabled()
  },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next month' })
    next.focus()
    await expect(next).toHaveFocus()
  },
}

export const Interactive: Story = {
  args: {
    value: new Date(2025, 8, 9),
    rangeEnd: null,
  },
  render: function Render(args) {
    const [month, setMonth] = useState(args.month ?? new Date(2025, 8, 1))
    const [value, setValue] = useState<Date | null>(args.value ?? null)
    return (
      <Calendar
        {...args}
        month={month}
        value={value}
        rangeEnd={null}
        onMonthChange={setMonth}
        onSelect={setValue}
      />
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /September 16, 2025/i }))
    await expect(
      canvas.getByRole('gridcell', { name: /September 16, 2025/i }),
    ).toHaveAttribute('aria-selected', 'true')
  },
}
