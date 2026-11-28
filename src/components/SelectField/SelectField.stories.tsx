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
          'Choose one option from a short list. Native `<select>` with SDS field chrome. Figma `Open` is browser-native (no prop). Figma `2136:2336`.',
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
    label: { control: { type: 'text' } },
    showLabel: { control: { type: 'boolean' }, description: 'Figma Has Label' },
    description: { control: { type: 'text' } },
    showDescription: { control: { type: 'boolean' }, description: 'Figma Has Description' },
    error: { control: { type: 'text' } },
    showError: { control: { type: 'boolean' }, description: 'Figma Has Error' },
    defaultValue: { control: { type: 'text' }, description: 'Figma Value' },
    disabled: { control: { type: 'boolean' } },
    children: { control: false },
    onChange: { control: false },
  },
} satisfies Meta<typeof SelectField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithDescription: Story = { args: { showDescription: true } }
export const Error: Story = { args: { showError: true } }
export const Disabled: Story = { args: { disabled: true } }
