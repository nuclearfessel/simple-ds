import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { SwitchField } from './SwitchField'

const meta = {
  title: 'Components/SwitchField',
  component: SwitchField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Immediate on/off settings. Prefer over Checkbox when the change applies right away. Figma `9762:1902`.',
      },
    },
    controls: {
      include: ['label', 'showLabel', 'description', 'showDescription', 'checked', 'disabled'],
    },
  },
  args: {
    label: 'Label',
    showLabel: true,
    description: 'Description',
    showDescription: true,
    checked: true,
    disabled: false,
  },
  argTypes: {
    label: { control: { type: 'text' } },
    showLabel: {
      name: 'showLabel',
      description: 'Figma Has Label',
      control: { type: 'boolean' },
    },
    description: { control: { type: 'text' } },
    showDescription: {
      name: 'showDescription',
      description: 'Figma Has Description',
      control: { type: 'boolean' },
    },
    checked: {
      name: 'checked',
      description: 'Figma Value Type (Checked / Unchecked)',
      control: { type: 'boolean' },
    },
    disabled: { control: { type: 'boolean' } },
  },
} satisfies Meta<typeof SwitchField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render(args) {
    const [on, setOn] = useState(true)
    return (
      <SwitchField {...args} checked={on} onChange={(e) => setOn(e.target.checked)} />
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch', { name: /Label/i })
    await expect(control).toBeChecked()
    await userEvent.click(control)
    await expect(control).not.toBeChecked()
  },
}

export const Off: Story = {
  render: function Render(args) {
    const [on, setOn] = useState(false)
    return (
      <SwitchField {...args} checked={on} onChange={(e) => setOn(e.target.checked)} />
    )
  },
}

export const Disabled: Story = {
  args: { disabled: true, checked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('switch', { name: /Label/i })).toBeDisabled()
  },
}
