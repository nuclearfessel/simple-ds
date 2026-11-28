import { useEffect, useState, type ComponentProps } from 'react'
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

function ControlledSwitch(args: ComponentProps<typeof SwitchField>) {
  const [on, setOn] = useState(Boolean(args.checked))
  useEffect(() => {
    setOn(Boolean(args.checked))
  }, [args.checked])
  return (
    <SwitchField {...args} checked={on} onChange={(e) => setOn(e.target.checked)} />
  )
}

export const Default: Story = {
  render: (args) => <ControlledSwitch {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const control = canvas.getByRole('switch', { name: /Label/i })
    await expect(control).toBeChecked()
    await userEvent.click(control)
    await expect(control).not.toBeChecked()
    // Restore so canvas matches Controls `checked: true` after the interaction.
    await userEvent.click(control)
    await expect(control).toBeChecked()
  },
}

export const Off: Story = {
  args: { checked: false },
  render: (args) => <ControlledSwitch {...args} />,
}

export const Disabled: Story = {
  args: { disabled: true, checked: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('switch', { name: /Label/i })).toBeDisabled()
  },
}
