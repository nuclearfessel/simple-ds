import type { Meta, StoryObj } from '@storybook/react-vite'
import { DocsSection, DocsShell, TypeRow } from './TokenGallery'
import { typeFamilies, typeScale, typeWeights } from './tokenData'

const meta = {
  title: 'Foundations/Typography',
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Families, modular scale, and weights. Compose type from these tokens instead of hard-coded font stacks or pixel sizes.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const FamiliesScaleWeights: Story = {
  render: () => (
    <DocsShell intro="Components default to Inter (family-sans). Load Noto Serif / Roboto Mono when using those families.">
      <DocsSection title="Families">
        <div className="sds-docs__list">
          {typeFamilies.map((item) => (
            <TypeRow
              key={item.name}
              label={item.name}
              sample="The quick brown fox"
              detail={item.value}
              style={{ fontFamily: `var(${item.cssVar})`, fontSize: 'var(--scale-04)' }}
            />
          ))}
        </div>
      </DocsSection>
      <DocsSection title="Scale">
        <div className="sds-docs__list">
          {typeScale.map((item) => (
            <TypeRow
              key={item.name}
              label={item.name}
              sample="Aa"
              detail={item.value}
              style={{
                fontFamily: 'var(--family-sans)',
                fontSize: `var(${item.cssVar})`,
                lineHeight: 1.2,
              }}
            />
          ))}
        </div>
      </DocsSection>
      <DocsSection title="Weights">
        <div className="sds-docs__list">
          {typeWeights.map((item) => (
            <TypeRow
              key={item.name}
              label={item.name}
              sample="Simple DS"
              detail={item.value}
              style={{
                fontFamily: 'var(--family-sans)',
                fontSize: 'var(--scale-04)',
                fontWeight: `var(${item.cssVar})` as unknown as number,
              }}
            />
          ))}
        </div>
      </DocsSection>
    </DocsShell>
  ),
}
