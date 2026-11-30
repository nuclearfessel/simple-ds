import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { Flex } from '../components/Flex'
import { FlexItem } from '../components/FlexItem'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'

const meta = {
  title: 'Examples/Home',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Simplified Home composition from Figma Examples / Home Page. Uses Header, Flex, Card, Button, and Footer.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Desktop: Story = {
  name: 'Desktop',
  render: () => (
    <div className="sds-stack" style={{ gap: 0, minHeight: '100vh' }}>
      <Header brand="Simple DS" navItems={['Product', 'Pricing', 'Docs']} signUpLabel="Get started" />
      <main
        className="sds-stack"
        style={{
          padding: 'var(--space-1600) var(--space-800)',
          gap: 'var(--space-1200)',
          maxWidth: 'calc(var(--space-4000) * 7.5)',
          marginInline: 'auto',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        <div
          className="sds-stack"
          style={{ alignItems: 'center', textAlign: 'center', gap: 'var(--space-400)' }}
        >
          <h1 style={{ margin: 0, fontSize: 'var(--scale-08)', lineHeight: 'var(--line-height-tight)' }}>
            Design once. Ship everywhere.
          </h1>
          <p style={{ margin: 0, maxWidth: '36rem', color: 'var(--text-default-secondary)' }}>
            Contracts, tokens, React, and Figma stay aligned so product teams move faster.
          </p>
          <Button label="Explore components" />
        </div>
        <Flex grid="third">
          <FlexItem span="full">
            <Card heading="Foundations" body="Color, space, type, and stroke tokens." />
          </FlexItem>
          <FlexItem span="full">
            <Card heading="Components" body="Accessible controls with Storybook docs." />
          </FlexItem>
          <FlexItem span="full">
            <Card heading="Patterns" body="Patterns and recipes composed from the system." />
          </FlexItem>
        </Flex>
      </main>
      <Footer
        brand="Simple DS"
        columns={[
          { title: 'Product', links: ['Components', 'Tokens'] },
          { title: 'Company', links: ['About', 'Contact'] },
        ]}
      />
    </div>
  ),
}
