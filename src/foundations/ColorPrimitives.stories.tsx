import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorGrid, DocsSection, DocsShell } from './TokenGallery'
import { paletteToSwatches, primitivePalettes } from './tokenData'

const meta = {
  title: 'Foundations/Color primitives',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Primitive color ramps from Foundations. These feed semantic Background / Text / Border tokens.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const AllPalettes: Story = {
  render: () => (
    <DocsShell intro="Raw palette steps. CSS variables are available on :root (for example --brand-800).">
      {Object.entries(primitivePalettes).map(([name, ramp]) => (
        <DocsSection key={name} title={name}>
          <ColorGrid items={paletteToSwatches(name, ramp)} />
        </DocsSection>
      ))}
    </DocsShell>
  ),
}
