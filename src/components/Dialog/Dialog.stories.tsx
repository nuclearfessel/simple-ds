import { useState, type CSSProperties, type ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect, userEvent, within } from 'storybook/test'
import { Button } from '../Button'
import { ButtonGroup } from '../ButtonGroup'
import { Dialog, type DialogType } from './Dialog'

/** Outer frame the scrim docks to — no padding, so bottom sheet can sit flush. */
const demoShellStyle: CSSProperties = {
  position: 'relative',
  boxSizing: 'border-box',
  overflow: 'hidden',
  width: '100%',
  height: 480,
  /* Square corners — rounded shell + overflow clips a flush bottom sheet’s sides */
  background: 'var(--surface-neutral-tertiary-default)',
  border: 'var(--stroke-border) solid var(--border-neutral-secondary)',
}

const mobileShellStyle: CSSProperties = {
  ...demoShellStyle,
  width: 390,
  maxWidth: '100%',
  height: 320,
  margin: '0 auto',
  border: 'var(--stroke-border) solid var(--border-neutral-secondary)',
  /* Top-only radius so a flush bottom sheet isn’t clipped at the sides */
  borderRadius: 'var(--radius-200) var(--radius-200) 0 0',
}

const demoChromeStyle: CSSProperties = {
  position: 'relative',
  zIndex: 0,
  boxSizing: 'border-box',
  padding: 'var(--space-600)',
}

function DemoShell({
  frame,
  children,
  dialog,
}: {
  frame?: 'mobile'
  children: ReactNode
  dialog: ReactNode
}) {
  return (
    <div style={frame === 'mobile' ? mobileShellStyle : demoShellStyle}>
      <div style={demoChromeStyle}>{children}</div>
      {dialog}
    </div>
  )
}

function LaunchableDialog({
  launchLabel,
  type = 'card',
  title = 'Text Heading',
  dismissible = true,
  children = 'Body text',
  initiallyOpen = false,
  frame,
}: {
  launchLabel: string
  type?: DialogType
  title?: string
  dismissible?: boolean
  children?: ReactNode
  initiallyOpen?: boolean
  frame?: 'mobile'
}) {
  const [open, setOpen] = useState(initiallyOpen)

  return (
    <DemoShell
      frame={frame}
      dialog={
        <Dialog
          open={open}
          type={type}
          title={title}
          dismissible={dismissible}
          contained
          onClose={dismissible ? () => setOpen(false) : undefined}
        >
          {children}
        </Dialog>
      }
    >
      <Button
        variant="primary"
        label={launchLabel}
        onClick={() => setOpen(true)}
      />
    </DemoShell>
  )
}

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Two surfaces: **Dialog** (centered card) and **Bottom sheet** (mobile-only, slides up from the bottom edge). Same content API; different layout, motion, and viewport. Figma `192:31534` / `9762:696`.',
      },
    },
    layout: 'padded',
    controls: {
      include: ['open', 'type', 'title', 'children', 'dismissible'],
    },
  },
  args: {
    open: false,
    type: 'card' as const,
    title: 'Text Heading',
    dismissible: true,
    children: 'Body text',
  },
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['card', 'bottomSheet'],
      labels: { card: 'Card (dialog)', bottomSheet: 'Bottom sheet (mobile)' },
    },
    title: {
      name: 'title',
      description: 'Figma Heading',
      control: { type: 'text' },
    },
    children: {
      name: 'children',
      description: 'Figma Body',
      control: { type: 'text' },
    },
    dismissible: { control: { type: 'boolean' } },
    open: { control: { type: 'boolean' } },
    onClose: { control: false },
    contained: { control: false },
    className: { table: { disable: true }, control: false },
  },
} satisfies Meta<typeof Dialog>

export default meta
type Story = StoryObj<typeof meta>

/** Docs landing preview: launch either surface from buttons. */
export const Docs: Story = {
  name: 'Docs',
  render: () => {
    const [active, setActive] = useState<DialogType | null>(null)
    return (
      <DemoShell
        dialog={
          <Dialog
            open={active !== null}
            type={active ?? 'card'}
            title="Text Heading"
            dismissible
            contained
            onClose={() => setActive(null)}
          >
            Body text
          </Dialog>
        }
      >
        <ButtonGroup>
          <Button
            variant="primary"
            label="Launch dialog"
            onClick={() => setActive('card')}
          />
          <Button
            variant="neutral"
            label="Launch bottom sheet"
            onClick={() => setActive('bottomSheet')}
          />
        </ButtonGroup>
      </DemoShell>
    )
  },
}

export const Card: Story = {
  render: () => <LaunchableDialog launchLabel="Launch dialog" type="card" />,
}

export const BottomSheet: Story = {
  name: 'Bottom sheet',
  parameters: {
    docs: {
      description: {
        story:
          'Mobile-only. Slides up from the bottom of the preview frame and spans its full width.',
      },
    },
  },
  render: () => (
    <LaunchableDialog
      launchLabel="Launch bottom sheet"
      type="bottomSheet"
      frame="mobile"
    />
  ),
}

export const NotDismissible: Story = {
  render: () => (
    <LaunchableDialog
      launchLabel="Launch dialog"
      type="card"
      dismissible={false}
      initiallyOpen
    >
      <p>Body text — dismiss is disabled; close via story remount.</p>
      <ButtonGroup>
        <Button variant="primary" label="Confirm" />
      </ButtonGroup>
    </LaunchableDialog>
  ),
}

export const WithActions: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <DemoShell
        dialog={
          <Dialog
            open={open}
            type="card"
            title="Text Heading"
            dismissible
            contained
            onClose={() => setOpen(false)}
          >
            <p style={{ margin: 0 }}>Body text</p>
            <ButtonGroup>
              <Button variant="neutral" label="Cancel" onClick={() => setOpen(false)} />
              <Button variant="primary" label="Confirm" onClick={() => setOpen(false)} />
            </ButtonGroup>
          </Dialog>
        }
      >
        <Button
          variant="primary"
          label="Launch dialog"
          onClick={() => setOpen(true)}
        />
      </DemoShell>
    )
  },
}

export const FocusVisible: Story = {
  render: () => {
    const [open, setOpen] = useState(true)
    return (
      <DemoShell
        dialog={
          <Dialog
            open={open}
            type="card"
            title="Text Heading"
            dismissible
            contained
            onClose={() => setOpen(false)}
          >
            Body text
          </Dialog>
        }
      >
        {open ? null : (
          <Button
            variant="primary"
            label="Launch dialog"
            onClick={() => setOpen(true)}
          />
        )}
      </DemoShell>
    )
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const close = canvas.getByRole('button', { name: 'Close dialog' })
    await userEvent.tab()
    await expect(close).toHaveFocus()
  },
}
