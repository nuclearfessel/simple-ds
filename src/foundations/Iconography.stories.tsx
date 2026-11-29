import type { Meta, StoryObj } from '@storybook/react-vite'
import { CatalogIcon, ICON_NAMES } from '../components/icons/CatalogIcon'
import { DocsSection, DocsShell } from './TokenGallery'

const meta = {
  title: 'Foundations/Iconography',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Full glyph catalog from Simple DS - Foundations → Icons. Stroke sizes live under Stroke & icon; use CatalogIcon / Icons in product code.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Catalog: Story = {
  render: () => (
    <DocsShell intro="287 glyphs mirrored from Foundations Icons (sizes 16–48 in Figma). Storybook renders the Lucide equivalents via CatalogIcon.">
      <DocsSection title={`Catalog (${ICON_NAMES.length})`}>
        <div className="sds-iconography-grid">
          {ICON_NAMES.map((name) => (
            <div key={name} className="sds-iconography-cell">
              <CatalogIcon name={name} size={24} strokeWidth={1.5} />
              <p className="sds-iconography-cell__name">{name}</p>
            </div>
          ))}
        </div>
      </DocsSection>
    </DocsShell>
  ),
}
