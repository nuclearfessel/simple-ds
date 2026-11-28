import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CARD_ICON_NAMES, DEFAULT_CARD_ICON } from './Card'

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Card — Figma `2142:11380`. Axes: Asset Type × Variant × Direction. `iconTrue` toggles the icon; `iconName` picks from the Icons catalog (INSTANCE_SWAP).',
      },
    },
  },
  args: {
    heading: 'Title',
    body: 'Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.',
    assetType: 'icon',
    variant: 'stroke',
    direction: 'horizontal',
    iconTrue: true,
    iconName: DEFAULT_CARD_ICON,
    showButton: true,
    buttonLabel: 'Button',
  },
  argTypes: {
    assetType: { control: 'select', options: ['icon', 'image'] },
    variant: { control: 'select', options: ['stroke', 'default'] },
    direction: { control: 'select', options: ['horizontal', 'vertical'] },
    iconTrue: { control: 'boolean', name: 'iconTrue' },
    iconName: {
      control: 'select',
      options: [...CARD_ICON_NAMES],
      if: { arg: 'iconTrue', truthy: true },
    },
    showButton: { control: 'boolean' },
    icon: { control: false },
    image: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const IconStrokeHorizontal: Story = {}

export const IconOff: Story = {
  args: { iconTrue: false },
}

export const IconStar: Story = {
  args: { iconName: 'Star', iconTrue: true },
}

export const IconStrokeVertical: Story = {
  args: { direction: 'vertical' },
}

export const IconDefaultHorizontal: Story = {
  args: { variant: 'default' },
}

export const ImageStrokeHorizontal: Story = {
  args: { assetType: 'image', iconTrue: false },
}

export const PlaygroundSample: Story = {
  name: 'Playground sample',
  args: {
    heading: 'Introducing the redesigned Figma',
    body: 'Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.',
    assetType: 'icon',
    variant: 'stroke',
    direction: 'horizontal',
    iconTrue: true,
    iconName: 'Star',
    buttonLabel: 'Read this article',
    secondaryButtonLabel: 'Button',
  },
}
