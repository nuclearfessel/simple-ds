import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection, DocsShell, SpaceRow } from './TokenGallery'
import { spaceScale } from './tokenData'

const meta = {
  title: 'Foundations/Spacing',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Shared space scale for padding and gaps. Parents own rhythm between siblings - see Guidelines → Spacing and rhythm.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Scale: Story = {
  render: () => (
    <DocsShell intro="Positive space tokens only. Negative offsets exist as --space-negative-* for pull layouts.">
      <DocsSection title="Space">
        <div className="sds-docs__list">
          {spaceScale.map((item) => (
            <SpaceRow key={item.name} {...item} />
          ))}
        </div>
      </DocsSection>
    </DocsShell>
  ),
}
