import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection, DocsShell, RadiusRow } from './TokenGallery'
import { radiusScale } from './tokenData'

const meta = {
  title: 'Foundations/Radius',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Corner radius tokens. Buttons, fields, and tags use radius-200 by default.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Scale: Story = {
  render: () => (
    <DocsShell>
      <DocsSection title="Radius">
        <div className="sds-docs__list">
          {radiusScale.map((item) => (
            <RadiusRow key={item.name} {...item} />
          ))}
        </div>
      </DocsSection>
    </DocsShell>
  ),
}
