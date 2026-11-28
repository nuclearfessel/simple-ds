import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SwitchField } from './SwitchField'

const meta = {
  title: 'Components/SwitchField',
  component: SwitchField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Switch / toggle from Figma `9762:1902`. Renders a checkbox with `role="switch"` plus optional label and description.',
      },
    },
  },
  args: {
    label: 'Label',
    showLabel: true,
    description: 'Description',
    showDescription: true,
    disabled: false,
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
}
