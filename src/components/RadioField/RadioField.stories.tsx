import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { RadioField } from './RadioField'

const meta = {
  title: 'Components/RadioField',
  component: RadioField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Exclusive choice in a small set. Group options with a shared `name`. Figma `9762:1412`.',
      },
    },
    controls: {
      include: ['label', 'description', 'showDescription', 'checked', 'disabled'],
    },
  },
  args: {
    label: 'Label',
    description: 'Description',
    showDescription: true,
    name: 'demo',
    checked: true,
    disabled: false,
  },
  argTypes: {
    label: { control: { type: 'text' } },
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
} satisfies Meta<typeof RadioField>

export default meta
type Story = StoryObj<typeof meta>

export const Group: Story = {
  render: function Render(args) {
    const [value, setValue] = useState('a')
    return (
      <div className="sds-stack">
        <RadioField
          {...args}
          label="Option A"
          value="a"
          checked={value === 'a'}
          onChange={() => setValue('a')}
        />
        <RadioField
          {...args}
          label="Option B"
          value="b"
          checked={value === 'b'}
          onChange={() => setValue('b')}
        />
      </div>
    )
  },
}

export const Disabled: Story = {
  args: { disabled: true, checked: true },
}
