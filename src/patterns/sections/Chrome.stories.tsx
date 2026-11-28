import type { Meta, StoryObj } from '@storybook/react-vite'
import { FooterPattern, HeaderPattern } from './SectionPatterns'

const meta = {
  title: 'Sections/Chrome',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Header and Footer section patterns from Figma Sections.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Header: Story = { render: () => <HeaderPattern /> }
export const Footer: Story = { render: () => <FooterPattern /> }
