import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, fn, userEvent, within } from 'storybook/test'
import {
  Notification,
  NOTIFICATION_ICON_NAMES,
  DEFAULT_NOTIFICATION_ICON,
} from './Notification'

const meta = {
  title: 'Components/Notification',
  component: Notification,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Inline feedback. Use **hasIcon** / **hasButton** toggles and **iconName** for the Icons catalog. Figma `3222:7329`.',
      },
    },
    layout: 'padded',
    controls: {
      include: [
        'variant',
        'title',
        'body',
        'dismissible',
        'hasIcon',
        'iconName',
        'hasButton',
        'buttonLabel',
      ],
    },
  },
  args: {
    variant: 'message' as const,
    dismissible: true,
    hasIcon: true,
    hasButton: true,
    iconName: DEFAULT_NOTIFICATION_ICON,
    title: 'Title',
    body: 'Body text.',
    buttonLabel: 'Button',
    onDismiss: fn(),
    onButtonClick: fn(),
  },
  argTypes: {
    variant: { control: { type: 'select' }, options: ['message', 'alert'] },
    title: { control: { type: 'text' } },
    body: { control: { type: 'text' } },
    buttonLabel: { control: { type: 'text' } },
    dismissible: { control: { type: 'boolean' } },
    hasIcon: { control: { type: 'boolean' }, table: { category: 'Icon' } },
    iconName: {
      control: { type: 'select' },
      options: [...NOTIFICATION_ICON_NAMES],
      table: { category: 'Icon' },
    },
    hasButton: { control: { type: 'boolean' } },
    icon: { table: { disable: true }, control: false },
    onDismiss: { control: false },
    onButtonClick: { control: false },
    className: { table: { disable: true }, control: false },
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
