import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  HeroActions,
  HeroBasic,
  HeroForm,
  HeroImage,
  HeroNewsletter,
} from './SectionPatterns'

const meta = {
  title: 'Sections/Heroes',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Hero section patterns from the Figma Sections → Hero Sections group.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const HeroBasicStory: Story = { name: 'Hero Basic', render: () => <HeroBasic /> }
export const HeroActionsStory: Story = { name: 'Hero Actions', render: () => <HeroActions /> }
export const HeroNewsletterStory: Story = {
  name: 'Hero Newsletter',
  render: () => <HeroNewsletter />,
}
export const HeroFormStory: Story = { name: 'Hero Form', render: () => <HeroForm /> }
export const HeroImageStory: Story = { name: 'Hero Image', render: () => <HeroImage /> }
