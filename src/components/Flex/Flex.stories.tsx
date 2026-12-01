import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flex } from './Flex'

function DemoCell({ label }: { label: string }) {
  return (
    <div
      style={{
        padding: 'var(--space-300)',
        background: 'var(--surface-neutral-tertiary-default)',
        borderRadius: 'var(--radius-200)',
        color: 'var(--text-default-default)',
        fontFamily: 'var(--family-sans), system-ui, sans-serif',
        fontSize: 'var(--scale-03)',
      }}
    >
      {label}
    </div>
  )
}

function GridDemo({ grid }: { grid: 'auto' | 'quarter' | 'third' | 'half' }) {
  const labels =
    grid === 'auto'
      ? ['A', 'B', 'C']
      : grid === 'quarter'
        ? ['1', '2', '3', '4']
        : grid === 'third'
          ? ['1', '2', '3']
          : ['1', '2']
  return (
    <div className="sds-demo-frame">
      <Flex grid={grid}>
        {labels.map((label) => (
          <DemoCell key={label} label={label} />
        ))}
      </Flex>
    </div>
  )
}

const meta = {
  title: 'Components/Flex',
  component: Flex,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Responsive flex layout from the Composition guide (`3051:11887`). Sets child flex-basis via `grid` (auto, quarter, third, half). Wraps by default; children go full width below 720px.',
      },
    },
  },
  args: { grid: 'auto' },
  argTypes: {
    grid: {
      control: 'select',
      options: ['auto', 'quarter', 'third', 'half'],
    },
    children: { control: false },
  },
} satisfies Meta<typeof Flex>

export default meta
type Story = StoryObj<typeof meta>

export const Auto: Story = {
  render: () => <GridDemo grid="auto" />,
}

export const Quarter: Story = {
  render: () => <GridDemo grid="quarter" />,
}

export const Third: Story = {
  render: () => <GridDemo grid="third" />,
}

export const Half: Story = {
  render: () => <GridDemo grid="half" />,
}