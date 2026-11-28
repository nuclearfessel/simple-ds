import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './Tooltip'

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Static tooltip bubble with directional beak (CSS placement, not floating-ui). Figma `315:32700`.',
      },
    },
  },
  args: {
    placement: 'top',
    title: 'Title',
    body: 'Body text',
    hasBody: true,
  },
  argTypes: {
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    children: { control: false },
  },
} satisfies Meta<typeof Tooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Top: Story = { args: { placement: 'top' } }
export const Bottom: Story = { args: { placement: 'bottom' } }
export const Left: Story = { args: { placement: 'left' } }
export const Right: Story = { args: { placement: 'right' } }
export const TitleOnly: Story = { args: { hasBody: false } }

export const AllPlacements: Story = {
  render: () => (
    <div className="sds-row sds-row--200" style={{ flexWrap: 'wrap' }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((placement) => (
        <Tooltip key={placement} placement={placement} title={placement} />
      ))}
    </div>
  ),
}