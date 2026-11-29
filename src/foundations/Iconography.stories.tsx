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
          'Foundational glyph catalog from Simple DS - Foundations → Icons. Use CatalogIcon / Icons in product code; icon *box* sizes are on Stroke & icon.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Catalog: Story = {
  render: () => (
    <DocsShell intro="Foundational glyph set — 287 names mirrored from Foundations → Icons (Figma sizes 16–48). Storybook renders Lucide equivalents via CatalogIcon.">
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
