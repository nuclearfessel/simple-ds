import type { Meta, StoryObj } from '@storybook/react-vite'
import { Flex } from '../Flex'
import { FlexItem, type FlexItemSpan } from './FlexItem'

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

function SpanDemo({ span }: { span: FlexItemSpan }) {
  return (
    <div className="sds-demo-frame">
      <Flex grid="auto">
        <FlexItem span={span}>
          <DemoCell label={`span=${span}`} />
        </FlexItem>
        <FlexItem>
          <DemoCell label="default item" />
        </FlexItem>
        <FlexItem>
          <DemoCell label="default item" />
        </FlexItem>
      </Flex>
    </div>
  )
}

const meta = {
  title: 'Components/FlexItem',
  component: FlexItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Optional explicit span for Flex children (minor, major, half, full). Composition guide `3051:11890`. Full width on viewports 720px and below.',
      },
    },
  },
  args: { span: 'minor' },
  argTypes: {
    span: {
      control: 'select',
      options: ['minor', 'major', 'half', 'full'],
    },
    children: { control: false },
  },
} satisfies Meta<typeof FlexItem>

export default meta
type Story = StoryObj<typeof meta>

export const Minor: Story = {
  render: () => <SpanDemo span="minor" />,
}

export const Major: Story = {
  render: () => <SpanDemo span="major" />,
}

export const Half: Story = {
  render: () => <SpanDemo span="half" />,
}

export const Full: Story = {
  render: () => <SpanDemo span="full" />,
}