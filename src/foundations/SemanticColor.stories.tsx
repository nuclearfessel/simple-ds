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
          'Background, text, and border roles for product UI. Values switch with data-theme="sds-light|sds-dark" (toolbar). Prefer these over primitives in components.',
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
