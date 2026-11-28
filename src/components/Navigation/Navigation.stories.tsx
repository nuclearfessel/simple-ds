import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { Navigation } from './Navigation'

const allLinks = [
  { label: 'Link 1', href: '#1', current: true },
  { label: 'Link 2', href: '#2' },
  { label: 'Link 3', href: '#3' },
  { label: 'Link 4', href: '#4' },
  { label: 'Link 5', href: '#5' },
  { label: 'Link 6', href: '#6' },
  { label: 'Link 7', href: '#7' },
]

type NavArgs = ComponentProps<typeof Navigation> & { linkCount?: number }

const meta = {
  title: 'Components/Navigation',
  component: Navigation,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Pill-style navigation. **linkCount** mirrors Figma Link 1–7 visibility. Figma `2194:14984`.',
      },
    },
    controls: {
      include: ['direction', 'linkCount'],
    },
  },
  args: {
    direction: 'row' as const,
    linkCount: 4,
  },
  argTypes: {
    direction: { control: { type: 'select' }, options: ['row', 'column'] },
    linkCount: {
      name: 'linkCount',
      description: 'Figma Link 1–7 — how many pills to show',
      control: { type: 'range', min: 1, max: 7, step: 1 },
    },
    links: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
  },
} satisfies Meta<NavArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Row: Story = {
  render: (args) => {
    const { linkCount = 4, ...rest } = args as NavArgs
    return <Navigation {...rest} links={allLinks.slice(0, linkCount)} />
  },
}

export const Column: Story = {
  args: { direction: 'column' },
  render: Row.render,
}

export const CurrentPage: Story = {
  render: Row.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const current = canvas.getByRole('link', { name: 'Link 1' })
    await expect(current).toHaveAttribute('aria-current', 'page')
  },
}

export const FocusVisible: Story = {
  render: Row.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Link 2' })
    link.focus()
    await expect(link).toHaveFocus()
  },
}
