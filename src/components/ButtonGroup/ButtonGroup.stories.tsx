import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button'
import { ButtonGroup } from './ButtonGroup'

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Aligns related actions in forms and dialogs (Justify / Start / End / Center / Stack). Prefer this over ad-hoc button margins. Figma `2072:9432`.',
      },
    },
  },
  args: { align: 'justify' },
  argTypes: {
    align: {
      control: 'select',
      options: ['justify', 'start', 'end', 'center', 'stack'],
    },
    children: { control: false },
  },
} satisfies Meta<typeof ButtonGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Justify: Story = {
  render: (args) => (
    <div className="sds-demo-frame">
      <ButtonGroup {...args}>
        <Button variant="neutral">Cancel</Button>
        <Button variant="primary">Continue</Button>
      </ButtonGroup>
    </div>
  ),
}

export const Stack: Story = {
  args: { align: 'stack' },
  render: Justify.render,
}
