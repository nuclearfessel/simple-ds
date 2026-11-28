import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { InputField } from './InputField'

const meta = {
  title: 'Components/InputField',
  component: InputField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Single-line text with label, description, and error chrome. Use for email, name, and short values. Figma `2136:2263`.',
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
    type: 'text',
    onChange: fn(),
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
    },
  },
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('textbox', { name: 'Label' })
    await userEvent.clear(input)
    await userEvent.type(input, 'hello')
    await expect(input).toHaveValue('hello')
  },
}
export const Placeholder: Story = { args: { defaultValue: '', placeholder: 'Placeholder' } }
export const WithDescription: Story = { args: { showDescription: true } }
export const Error: Story = {
  args: { showError: true, error: 'This field is required' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toHaveTextContent('This field is required')
    await expect(canvas.getByRole('textbox', { name: 'Label' })).toHaveAttribute(
      'aria-invalid',
      'true',
    )
  },
}
export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('textbox', { name: 'Label' })).toBeDisabled()
  },
}
