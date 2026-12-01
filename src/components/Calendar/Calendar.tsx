import type { HTMLAttributes } from 'react'
import { IconButton } from '../IconButton'
import { Icons } from '../icons/Icons'
import './Calendar.css'

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const
const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function sameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function addMonths(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1)
}

export type CalendarDayCell = {
  date: Date
  inMonth: boolean
  hidden: boolean
}

/** Build a Sun–Sat grid for `month` (5 weeks, matching Figma Calendar). */
export function getCalendarCells(month: Date): CalendarDayCell[] {
  const year = month.getFullYear()
  const monthIndex = month.getMonth()
  const first = new Date(year, monthIndex, 1)
  const startOffset = first.getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const cells: CalendarDayCell[] = []

  for (let i = 0; i < 35; i += 1) {
    const dayNumber = i - startOffset + 1
    if (dayNumber < 1) {
      cells.push({
        date: new Date(year, monthIndex, dayNumber),
        inMonth: false,
        hidden: true,
      })
    } else if (dayNumber > daysInMonth) {
      cells.push({
        date: new Date(year, monthIndex, dayNumber),
        inMonth: false,
        hidden: false,
      })
    } else {
      cells.push({
        date: new Date(year, monthIndex, dayNumber),
        inMonth: true,
        hidden: false,
      })
    }
  }

  return cells
}

export type CalendarProps = {
  /** Visible month (day ignored). Default: today. */
  month?: Date
  /** Selected day, or range start when `rangeEnd` is set. */
  value?: Date | null
  /** Inclusive range end (optional). */
  rangeEnd?: Date | null
  onSelect?: (date: Date) => void
  onMonthChange?: (month: Date) => void
  disabled?: boolean
} & Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'>

/** Calendar — Figma `4333:9262`, paired with DatePickerField. */
export function Calendar({
  month: monthProp,
  value = null,
  rangeEnd = null,
  onSelect,
  onMonthChange,
  disabled = false,
  className,
  ...rest
}: CalendarProps) {
  const month = startOfDay(monthProp ?? value ?? new Date())
  const view = new Date(month.getFullYear(), month.getMonth(), 1)
  const cells = getCalendarCells(view)

  const selected = value ? startOfDay(value) : null
  const rangeStop = rangeEnd ? startOfDay(rangeEnd) : null
  const rangeStart =
    selected && rangeStop
      ? selected.getTime() <= rangeStop.getTime()
        ? selected
        : rangeStop
      : selected
  const rangeFinish =
    selected && rangeStop
      ? selected.getTime() <= rangeStop.getTime()
        ? rangeStop
        : selected
      : null

  const centerYear = view.getFullYear()
  const yearOptions = Array.from({ length: 21 }, (_, i) => centerYear - 10 + i)

  function shiftMonth(delta: number) {
    if (disabled) return
    onMonthChange?.(addMonths(view, delta))
  }

  function setMonthIndex(monthIndex: number) {
    if (disabled) return
    onMonthChange?.(new Date(view.getFullYear(), monthIndex, 1))
  }

  function setYear(year: number) {
    if (disabled) return
    onMonthChange?.(new Date(year, view.getMonth(), 1))
  }

  const classes = ['sds-calendar', className].filter(Boolean).join(' ')

  return (
    <div className={classes} role="group" aria-label="Calendar" {...rest}>
      <div className="sds-calendar__header">
        <IconButton
          aria-label="Previous month"
          iconName="ChevronLeft"
          variant="subtle"
          size="small"
          disabled={disabled}
          onClick={() => shiftMonth(-1)}
        />
        <div className="sds-calendar__selects">
          <div className="sds-calendar__select-wrap">
            <select
              className="sds-calendar__select"
              aria-label="Month"
              disabled={disabled}
              value={view.getMonth()}
              onChange={(event) => setMonthIndex(Number(event.target.value))}
            >
              {MONTHS.map((label, index) => (
                <option key={label} value={index}>
                  {MONTH_SHORT[index]}
                </option>
              ))}
            </select>
            <span className="sds-calendar__select-chevron" aria-hidden="true">
              <Icons name="ChevronDown" size={16} />
            </span>
          </div>
          <div className="sds-calendar__select-wrap">
            <select
              className="sds-calendar__select"
              aria-label="Year"
              disabled={disabled}
              value={view.getFullYear()}
              onChange={(event) => setYear(Number(event.target.value))}
            >
              {yearOptions.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <span className="sds-calendar__select-chevron" aria-hidden="true">
              <Icons name="ChevronDown" size={16} />
            </span>
          </div>
        </div>
        <IconButton
          aria-label="Next month"
          iconName="ChevronRight"
          variant="subtle"
          size="small"
          disabled={disabled}
          onClick={() => shiftMonth(1)}
        />
      </div>

      <div className="sds-calendar__table">
        <div className="sds-calendar__weekdays" aria-hidden="true">
          {WEEKDAYS.map((day) => (
            <span key={day} className="sds-calendar__weekday">
              {day}
            </span>
          ))}
        </div>
        <div className="sds-calendar__weeks" role="grid" aria-label={`${MONTHS[view.getMonth()]} ${view.getFullYear()}`}>
          {Array.from({ length: 5 }, (_, week) => (
            <div key={week} className="sds-calendar__week" role="row">
              {cells.slice(week * 7, week * 7 + 7).map((cell) => {
                const isActive =
                  !!rangeStart &&
                  (sameDay(cell.date, rangeStart) ||
                    (!!rangeFinish && sameDay(cell.date, rangeFinish)))
                const isRange =
                  !!rangeStart &&
                  !!rangeFinish &&
                  !isActive &&
                  cell.date.getTime() > rangeStart.getTime() &&
                  cell.date.getTime() < rangeFinish.getTime()
                const outside = !cell.inMonth
                const dayClasses = [
                  'sds-calendar__day',
                  isActive && 'sds-calendar__day--active',
                  isRange && 'sds-calendar__day--range',
                  outside && !cell.hidden && 'sds-calendar__day--outside',
                  cell.hidden && 'sds-calendar__day--hidden',
                ]
                  .filter(Boolean)
                  .join(' ')

                return (
                  <button
                    key={cell.date.toISOString()}
                    type="button"
                    role="gridcell"
                    className={dayClasses}
                    disabled={disabled || outside || cell.hidden}
                    aria-hidden={cell.hidden || undefined}
                    aria-selected={isActive || undefined}
                    aria-label={
                      cell.hidden
                        ? undefined
                        : cell.date.toLocaleDateString(undefined, {
                            weekday: 'long',
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric',
                          })
                    }
                    onClick={() => {
                      if (disabled || outside || cell.hidden) return
                      onSelect?.(cell.date)
                    }}
                  >
                    {cell.hidden ? '' : cell.date.getDate()}
                  </button>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
