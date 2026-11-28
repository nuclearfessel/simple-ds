import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { InputField } from './InputField'

const meta = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Text input field from Figma `2136:2263`. Optional label, description, and error. Default / Error / Disabled map to field chrome tokens.',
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
    placeholder: 'Placeholder',
    defaultValue: 'Value',
    disabled: false,
    onChange: fn(),
  },
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Placeholder: Story = { args: { defaultValue: '', placeholder: 'Placeholder' } }
export const WithDescription: Story = { args: { showDescription: true } }
export const Error: Story = { args: { showError: true, error: 'This field is required' } }
export const Disabled: Story = { args: { disabled: true } }
