import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorGrid, DocsSection, DocsShell } from './TokenGallery'
import { semanticGroups } from './tokenData'

const meta = {
  title: 'Foundations/Semantic color',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Theme-aware semantic colors. Values switch with data-theme="sds-light|sds-dark" (Storybook toolbar).',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const BackgroundTextBorder: Story = {
  render: () => (
    <DocsShell intro="Use these tokens in components instead of raw palette steps so Light/Dark stay aligned.">
      {Object.entries(semanticGroups).map(([group, names]) => (
        <DocsSection key={group} title={group}>
          <ColorGrid
            items={names.map((name) => ({
              name,
              cssVar: `--${name}`,
            }))}
          />
        </DocsSection>
      ))}
    </DocsShell>
  ),
}
