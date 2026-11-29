import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection, DocsShell, MeasureRow } from './TokenGallery'
import { iconSizes, strokeScale } from './tokenData'

const meta = {
  title: 'Foundations/Stroke & icon',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Border and focus stroke widths, plus icon box sizes for buttons and fields. Glyphs themselves are a separate foundation — see Iconography.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const StrokeAndIcon: Story = {
  render: () => (
    <DocsShell>
      <DocsSection title="Stroke">
        <div className="sds-docs__list">
          {strokeScale.map((item) => (
            <MeasureRow key={item.name} label={item.name} value={item.value}>
              <div
                style={{
                  width: 'var(--space-2400)',
                  height: 'var(--space-1200)',
                  boxShadow: `inset 0 0 0 var(${item.cssVar}) var(--border-brand-default)`,
                  borderRadius: 'var(--radius-200)',
                  background: 'var(--background-default-default)',
                }}
              />
            </MeasureRow>
          ))}
        </div>
      </DocsSection>
      <DocsSection title="Icon size">
        <div className="sds-docs__list">
          {iconSizes.map((item) => (
            <MeasureRow key={item.name} label={item.name} value={item.value}>
              <div
                style={{
                  width: `var(${item.cssVar})`,
                  height: `var(${item.cssVar})`,
                  background: 'var(--background-brand-default)',
                  borderRadius: 'var(--radius-100)',
                }}
              />
            </MeasureRow>
          ))}
        </div>
      </DocsSection>
    </DocsShell>
  ),
}
