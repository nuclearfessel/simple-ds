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
          'Native date input with field chrome. Figma Day/Month/Year map to a single **defaultValue** (`YYYY-MM-DD`). Figma `4302:7505`.',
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
        'defaultValue',
        'disabled',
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
    defaultValue: '2026-03-15',
    disabled: false,
  },
  argTypes: {
    label: { control: { type: 'text' } },
    showLabel: { control: { type: 'boolean' }, description: 'Figma Has Label' },
    description: { control: { type: 'text' } },
    showDescription: { control: { type: 'boolean' }, description: 'Figma Has Description' },
    error: { control: { type: 'text' } },
    showError: { control: { type: 'boolean' }, description: 'Figma Has Error' },
    defaultValue: { control: { type: 'text' }, description: 'Figma Day/Month/Year as YYYY-MM-DD' },
    disabled: { control: { type: 'boolean' } },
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