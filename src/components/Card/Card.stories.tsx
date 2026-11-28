import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button'
import { ButtonGroup } from '../ButtonGroup'
import { Card } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Composable product card with heading, body, and a children slot for assets or actions. Width is 100% — parent auto layout owns sizing. Code-only; see Composition guide and Review Card `2236:16106` in Figma.',
      },
    },
  },
  args: {
    heading: 'Design tokens',
    body: 'Color, space, radius, and type scale exported from Foundations.',
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithActions: Story = {
  render: (args) => (
    <Card {...args}>
      <ButtonGroup align="start">
        <Button size="small" variant="neutral">
          Primary
        </Button>
        <Button size="small" variant="subtle">
          Secondary
        </Button>
      </ButtonGroup>
    </Card>
  ),
}