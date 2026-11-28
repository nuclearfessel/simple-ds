import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, within } from 'storybook/test'
import { DateInputField } from './DateInputField'

const meta = {
  title: 'Components/DateInputField',
  component: DateInputField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Native date input with field label, description, and error chrome. Figma `4302:7505`.',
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
    defaultValue: '2026-03-15',
    disabled: false,
  },
} satisfies Meta<typeof DateInputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithDescription: Story = { args: { showDescription: true } }

export const Error: Story = {
  args: { showError: true, error: 'Enter a valid date' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('alert')).toHaveTextContent('Enter a valid date')
  },
}

export const Disabled: Story = {
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByLabelText('Label')
    await expect(input).toBeDisabled()
  },
}