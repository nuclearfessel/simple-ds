import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, within } from 'storybook/test'
import { useState } from 'react'
import { Pagination } from './Pagination'

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Move through paged content. Previous / Next disable at the ends; numbered pages collapse with an ellipsis on long lists. Figma `9762:899`.',
      },
    },
  },
  args: {
    current: 1,
    total: 68,
    onChange: fn(),
  },
} satisfies Meta<typeof Pagination>

export default meta
type Story = StoryObj<typeof meta>

export const FirstPage: Story = {
  args: { current: 1, total: 68 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeEnabled()
  },
}

/** Prev control disabled at the start of the range. */
export const Disabled: Story = {
  args: { current: 1, total: 68 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeDisabled()
  },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const next = canvas.getByRole('button', { name: 'Next' })
    next.focus()
    await expect(next).toHaveFocus()
  },
}

export const LastPage: Story = {
  args: { current: 68, total: 68 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Next' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Previous' })).toBeEnabled()
  },
}

export const MiddlePage: Story = {
  args: { current: 12, total: 68 },
}

export const ShortList: Story = {
  args: { current: 2, total: 5 },
}

export const Interactive: Story = {
  args: { total: 12 },
  render: function Render(args) {
    const [current, setCurrent] = useState(args.current ?? 1)
    return <Pagination {...args} current={current} onChange={setCurrent} />
  },
}