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
          'Radio field from Figma `9762:1412`. Group options with a shared `name`; selection is the field value in product code.',
      },
    },
  },
  args: {
    label: 'Label',
    description: 'Description',
    showDescription: true,
    name: 'demo',
    disabled: false,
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
