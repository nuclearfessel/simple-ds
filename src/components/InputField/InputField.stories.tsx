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
    controls: {
      include: [
        'label',
        'showLabel',
        'description',
        'showDescription',
        'error',
        'showError',
        'placeholder',
        'defaultValue',
        'disabled',
        'type',
      ],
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
    error: { control: { type: 'text' } },
    showError: {
      name: 'showError',
      description: 'Figma Has Error',
      control: { type: 'boolean' },
    },
    placeholder: { control: { type: 'text' } },
    defaultValue: {
      name: 'defaultValue',
      description: 'Figma Value',
      control: { type: 'text' },
    },
    disabled: { control: { type: 'boolean' } },
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
    },
    onChange: { control: false },
    className: { table: { disable: true }, control: false },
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
