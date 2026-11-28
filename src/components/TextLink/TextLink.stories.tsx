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
          'Inline text actions and quiet navigation. Figma `Text` maps to **label**. Figma `2087:8483`.',
      },
    },
    controls: {
      include: ['label', 'href'],
    },
  },
  args: {
    label: 'Forgot password?',
    href: '#',
  },
  argTypes: {
    label: {
      name: 'label',
      description: 'Figma Text',
      control: { type: 'text' },
    },
    href: { control: { type: 'text' } },
    children: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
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
