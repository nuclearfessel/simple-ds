import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckboxField, type CheckboxValue } from './CheckboxField'

const meta = {
  title: 'Components/CheckboxField',
  component: CheckboxField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Binary or indeterminate choices (terms, multi-select lists). Supports mixed state via `aria-checked`. Figma `9762:1441`.',
      },
    },
  },
  args: {
    label: 'Label',
    description: 'Description',
    showDescription: true,
    valueType: 'checked',
    disabled: false,
  },
  argTypes: {
    valueType: {
      control: 'select',
      options: ['unchecked', 'checked', 'indeterminate'],
    },
  },
} satisfies Meta<typeof CheckboxField>

export default meta
type Story = StoryObj<typeof meta>

export const Checked: Story = {
  render: function Render(args) {
    const [value, setValue] = useState<CheckboxValue>(args.valueType ?? 'checked')
    return (
      <CheckboxField
        {...args}
        valueType={value}
        onChange={(e) => setValue(e.target.checked ? 'checked' : 'unchecked')}
      />
    )
  },
}

export const Unchecked: Story = {
  ...Checked,
  args: { valueType: 'unchecked' },
}

export const Indeterminate: Story = {
  args: { valueType: 'indeterminate' },
}

export const Disabled: Story = {
  args: { disabled: true, valueType: 'checked' },
}
