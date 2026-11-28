import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { SelectField } from './SelectField'

const meta = {
  title: 'Components/SelectField',
  component: SelectField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Select field from Figma `2136:2336`. Native `<select>` with SDS field chrome and chevron affordance.',
      },
    },
  },
  args: {
    label: 'Label',
    showLabel: true,
    description: 'Description',
    showDescription: false,
    error: 'Error',
    showError: false,
    disabled: false,
    defaultValue: 'one',
    onChange: fn(),
    children: (
      <>
        <option value="one">Option one</option>
        <option value="two">Option two</option>
        <option value="three">Option three</option>
      </>
    ),
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof SelectField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithDescription: Story = { args: { showDescription: true } }
export const Error: Story = { args: { showError: true } }
export const Disabled: Story = { args: { disabled: true } }
