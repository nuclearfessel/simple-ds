import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { TextareaField } from './TextareaField'

const meta = {
  title: 'Components/TextareaField',
  component: TextareaField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Multi-line text with the same label / description / error patterns as InputField. Use for messages and notes. Figma `9762:3088`.',
      },
    },
  },
  args: {
    label: 'Label',
    showLabel: true,
    description: 'Description',
    showDescription: false,
    error: 'Hint',
    showError: false,
    placeholder: '',
    defaultValue: 'Value',
    disabled: false,
    rows: 4,
    onChange: fn(),
  },
  argTypes: {
    rows: { control: 'number' },
  },
} satisfies Meta<typeof TextareaField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Placeholder: Story = {
  args: { defaultValue: '', placeholder: 'Write something…' },
}
export const Error: Story = { args: { showError: true } }
export const Disabled: Story = { args: { disabled: true } }
