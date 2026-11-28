import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Tag } from './Tag'

const meta = {
  title: 'Components/Tag',
  component: Tag,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Compact status or category chips. Schemes Brand / Neutral / Positive / Danger / Warning × Primary / Secondary; optional remove. Figma `56:8830`.',
      },
    },
  },
  args: {
    label: 'Tag',
    scheme: 'brand',
    variant: 'primary',
    removable: true,
    onRemove: fn(),
  },
  argTypes: {
    scheme: {
      control: 'select',
      options: ['brand', 'neutral', 'positive', 'danger', 'warning'],
    },
    variant: { control: 'select', options: ['primary', 'secondary'] },
    children: { control: false },
  },
} satisfies Meta<typeof Tag>

export default meta
type Story = StoryObj<typeof meta>

export const Brand: Story = {}
export const Neutral: Story = { args: { scheme: 'neutral' } }
export const Positive: Story = { args: { scheme: 'positive' } }
export const Danger: Story = { args: { scheme: 'danger' } }
export const Warning: Story = { args: { scheme: 'warning' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const NotRemovable: Story = { args: { removable: false } }

export const AllSchemes: Story = {
  render: () => (
    <div className="sds-row sds-row--200">
      {(['brand', 'neutral', 'positive', 'danger', 'warning'] as const).map((scheme) => (
        <Tag key={scheme} scheme={scheme} label={scheme} removable />
      ))}
    </div>
  ),
}
