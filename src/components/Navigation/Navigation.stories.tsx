import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Navigation } from './Navigation'

const sampleLinks = [
  { label: 'Dashboard', href: '#dashboard', current: true },
  { label: 'Projects', href: '#projects' },
  { label: 'Settings', href: '#settings' },
  { label: 'Help', href: '#help' },
]

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Pill-style navigation from a `links` array. Active route uses `aria-current="page"`. Figma Navigation Pill List `2194:14984`.',
      },
    },
  },
  args: {
    links: sampleLinks,
    direction: 'row',
  },
  argTypes: {
    direction: { control: 'select', options: ['row', 'column'] },
  },
} satisfies Meta<typeof Navigation>

export default meta
type Story = StoryObj<typeof meta>

export const Row: Story = {}

export const Column: Story = {
  args: { direction: 'column' },
}

export const CurrentPage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const current = canvas.getByRole('link', { name: 'Dashboard' })
    await expect(current).toHaveAttribute('aria-current', 'page')
  },
}

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Projects' })
    link.focus()
    await expect(link).toHaveFocus()
  },
}