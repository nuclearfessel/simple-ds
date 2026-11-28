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
        'rows',
      ],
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
    label: { control: { type: 'text' } },
    showLabel: { control: { type: 'boolean' }, description: 'Figma Has Label' },
    description: { control: { type: 'text' } },
    showDescription: { control: { type: 'boolean' }, description: 'Figma Has Description' },
    error: { control: { type: 'text' } },
    showError: { control: { type: 'boolean' }, description: 'Figma Has Error' },
    placeholder: { control: { type: 'text' } },
    defaultValue: { control: { type: 'text' }, description: 'Figma Value' },
    disabled: { control: { type: 'boolean' } },
    rows: { control: { type: 'number' } },
    onChange: { control: false },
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
