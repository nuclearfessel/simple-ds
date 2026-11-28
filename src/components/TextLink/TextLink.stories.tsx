import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { TextLink } from './TextLink'

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Inline text actions and quiet navigation (e.g. “Forgot password?”). Prefer sentence-case destinations over “click here”. Figma `2087:8483`.',
      },
    },
  },
  args: {
    label: 'Forgot password?',
    href: '#',
  },
} satisfies Meta<typeof TextLink>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Forgot password?' })
    await userEvent.tab()
    await expect(link).toHaveFocus()
  },
}
