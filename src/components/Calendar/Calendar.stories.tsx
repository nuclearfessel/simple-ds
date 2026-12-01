import { useState, type ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within, userEvent } from 'storybook/test'
import { Calendar } from './Calendar'

type CalendarStoryArgs = ComponentProps<typeof Calendar> & {
  /** Story-only: single day vs start/end range picking. */
  selectionMode?: 'single' | 'range'
}

/**
 * Live Calendar for Range / Single Day (and Docs embeds).
 * Seeds from args once — do not sync Date args on every render (Storybook
 * recreates Date objects each pass and would wipe clicks).
 */
function ControlledCalendar(args: CalendarStoryArgs) {
  const selectionMode =
    args.selectionMode ?? (args.rangeEnd != null ? 'range' : 'single')
  const [month, setMonth] = useState(
    () => args.month ?? args.value ?? new Date(2025, 8, 1),
  )
  const [value, setValue] = useState<Date | null>(() => args.value ?? null)
  const [rangeEnd, setRangeEnd] = useState<Date | null>(() => args.rangeEnd ?? null)

  function handleSelect(date: Date) {
    if (args.disabled) return

    if (selectionMode === 'single') {
      setValue(date)
      setRangeEnd(null)
      return
    }

    // Range: first click starts, second click ends, third click restarts.
    if (!value || rangeEnd) {
      setValue(date)
      setRangeEnd(null)
      return
    }
    setRangeEnd(date)
  }

  function handleMonthChange(next: Date) {
    if (args.disabled) return
    setMonth(next)
  }

  const {
    selectionMode: _mode,
    month: _month,
    value: _value,
    rangeEnd: _rangeEnd,
    onSelect: _onSelect,
    onMonthChange: _onMonthChange,
    ...rest
  } = args

  return (
    <Calendar
      {...rest}
      month={month}
      value={value}
      rangeEnd={selectionMode === 'range' ? rangeEnd : null}
      onMonthChange={handleMonthChange}
      onSelect={handleSelect}
    />
  )
}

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
    controls: {
      include: ['disabled'],
    },
  },
  args: {
    month: new Date(2025, 8, 1),
    value: new Date(2025, 8, 9),
    rangeEnd: new Date(2025, 8, 13),
    disabled: false,
  },
  argTypes: {
    disabled: { control: 'boolean' },
    month: { control: false },
    value: { control: false },
    rangeEnd: { control: false },
    onSelect: { control: false },
    onMonthChange: { control: false },
    selectionMode: { control: false },
  },
} satisfies Meta<CalendarStoryArgs>

export default meta
type Story = StoryObj<CalendarStoryArgs>

export const Range: Story = {
  args: {
    selectionMode: 'range',
    value: new Date(2025, 8, 9),
    rangeEnd: new Date(2025, 8, 13),
  },
  render: (args) => <ControlledCalendar {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('group', { name: 'Calendar' })).toBeInTheDocument()
    await expect(canvas.getByLabelText('Month')).toHaveValue('8')
    await expect(canvas.getByLabelText('Year')).toHaveValue('2025')

    await userEvent.click(canvas.getByRole('button', { name: 'Next month' }))
    await expect(canvas.getByLabelText('Month')).toHaveValue('9')

    await userEvent.click(canvas.getByRole('gridcell', { name: /October 10, 2025/i }))
    await userEvent.click(canvas.getByRole('gridcell', { name: /October 14, 2025/i }))
    await expect(
      canvas.getByRole('gridcell', { name: /October 10, 2025/i }),
    ).toHaveAttribute('aria-selected', 'true')
    await expect(
      canvas.getByRole('gridcell', { name: /October 14, 2025/i }),
    ).toHaveAttribute('aria-selected', 'true')
  },
}

export const SingleDay: Story = {
  args: {
    selectionMode: 'single',
    value: new Date(2025, 8, 15),
    rangeEnd: null,
  },
  render: (args) => <ControlledCalendar {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('gridcell', { name: /September 16, 2025/i }))
    await expect(
      canvas.getByRole('gridcell', { name: /September 16, 2025/i }),
    ).toHaveAttribute('aria-selected', 'true')
  },
}

/** Static demo — no live selection state. */
export const Disabled: Story = {
  args: {
    disabled: true,
    value: new Date(2025, 8, 9),
    rangeEnd: new Date(2025, 8, 13),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Previous month' })).toBeDisabled()
    await expect(canvas.getByLabelText('Month')).toBeDisabled()
  },
}

/** Static demo — focuses Next month for the focus ring. */
export const FocusVisible: Story = {
  args: {
    value: new Date(2025, 8, 15),
    rangeEnd: null,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next month' })
    next.focus()
    await expect(next).toHaveFocus()
  },
}
