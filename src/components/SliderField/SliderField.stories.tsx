import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { SliderField } from './SliderField'

const meta = {
  title: 'Components/SliderField',
  component: SliderField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Numeric range control with label and live output. Figma `589:17676`.',
      },
    },
  },
  args: {
    label: 'Label',
    showLabel: true,
    description: 'Description',
    showDescription: true,
    min: 0,
    max: 100,
    disabled: false,
  },
} satisfies Meta<typeof SliderField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(50)
    return (
      <SliderField
        {...args}
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slider = canvas.getByRole('slider', { name: /Label/i })
    await userEvent.tab()
    await expect(slider).toHaveFocus()
  },
}

export const Disabled: Story = {
  args: { disabled: true, value: 40 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('slider', { name: /Label/i })).toBeDisabled()
  },
}