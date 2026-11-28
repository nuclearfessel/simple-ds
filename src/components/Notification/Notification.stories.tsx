import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import { Notification } from './Notification'

const meta = {
  title: 'Components/Notification',
  component: Notification,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Inline feedback: Message (neutral border) or Alert (danger semantic fill). Figma `124:8256`.',
      },
    },
    layout: 'padded',
  },
  args: {
    variant: 'message',
    dismissible: true,
    hasIcon: true,
    hasButton: true,
    title: 'Title',
    body: 'Body text.',
    buttonLabel: 'Button',
    onDismiss: fn(),
    onButtonClick: fn(),
  },
  argTypes: {
    variant: { control: 'select', options: ['message', 'alert'] },
    onDismiss: { control: false },
    onButtonClick: { control: false },
  },
} satisfies Meta<typeof Notification>

export default meta
type Story = StoryObj<typeof meta>

export const Message: Story = { args: { variant: 'message' } }

export const Alert: Story = { args: { variant: 'alert' } }

export const NotDismissible: Story = { args: { dismissible: false } }

export const NoIcon: Story = { args: { hasIcon: false } }

export const NoButton: Story = { args: { hasButton: false } }

export const FocusVisible: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.tab()
    const dismiss = canvas.getByRole('button', { name: 'Dismiss notification' })
    await expect(dismiss).toHaveFocus()
  },
}

export const BothVariants: Story = {
  render: () => (
    <div className="sds-stack sds-stack--200" style={{ gap: 'var(--space-400)' }}>
      <Notification variant="message" />
      <Notification variant="alert" />
    </div>
  ),
}