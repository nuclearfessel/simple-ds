import type { Meta, StoryObj } from '@storybook/react-vite'
import { FooterPattern, HeaderPattern } from './SectionPatterns'

const meta = {
  title: 'Sections/Chrome',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Site chrome: Header (with mobile menu toggle) and Footer link columns. Place once per page shell.',
      },
    },
  },
} satisfies Meta

export default meta

export const Header: StoryObj<typeof HeaderPattern> = {
  render: (args) => <HeaderPattern {...args} />,
  args: {
    brand: 'Simple DS',
    navItems: ['Products', 'Solutions', 'Community', 'Resources', 'Pricing', 'Contact'],
    signInLabel: 'Sign in',
    signUpLabel: 'Sign up',
    defaultOpen: false,
  },
  argTypes: {
    defaultOpen: { control: 'boolean' },
    navItems: { control: 'object' },
  },
}

export const Footer: StoryObj<typeof FooterPattern> = {
  render: (args) => <FooterPattern {...args} />,
  args: {
    brand: 'Simple DS',
    columns: [
      { title: 'Use cases', links: ['UI design', 'UX design', 'Wireframing', 'Diagramming'] },
      { title: 'Explore', links: ['Design', 'Prototyping', 'Development', 'Design systems'] },
      { title: 'Resources', links: ['Blog', 'Best practices', 'Colors', 'Color wheel'] },
      { title: 'Company', links: ['About us', 'Careers', 'Newsroom', 'Contact'] },
    ],
  },
  argTypes: {
    columns: { control: 'object' },
  },
}
