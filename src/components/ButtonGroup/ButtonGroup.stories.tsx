import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button'
import { ButtonGroup } from './ButtonGroup'

type GroupArgs = ComponentProps<typeof ButtonGroup> & {
  showStart?: boolean
  showEnd?: boolean
}

const meta = {
  title: 'Components/ButtonGroup',
  component: ButtonGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Aligns related actions. **showStart** / **showEnd** mirror Figma Button Start / Button End. Figma `2072:9432`.',
      },
    },
    controls: {
      include: ['align', 'showStart', 'showEnd'],
    },
  },
  args: {
    align: 'justify' as const,
    showStart: true,
    showEnd: true,
  },
  argTypes: {
    align: {
      control: { type: 'select' },
      options: ['justify', 'start', 'end', 'center', 'stack'],
    },
    showStart: {
      name: 'showStart',
      description: 'Figma Button Start',
      control: { type: 'boolean' },
    },
    showEnd: {
      name: 'showEnd',
      description: 'Figma Button End',
      control: { type: 'boolean' },
    },
    children: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
  },
} satisfies Meta<GroupArgs>

export default meta
type Story = StoryObj<typeof meta>

export const Justify: Story = {
  render: (args) => {
    const { showStart = true, showEnd = true, ...rest } = args as GroupArgs
    return (
      <div className="sds-demo-frame">
        <ButtonGroup {...rest}>
          {showStart ? <Button variant="neutral">Cancel</Button> : null}
          {showEnd ? <Button variant="primary">Continue</Button> : null}
        </ButtonGroup>
      </div>
    )
  },
}

export const Stack: Story = {
  args: { align: 'stack' },
  render: Justify.render,
}
