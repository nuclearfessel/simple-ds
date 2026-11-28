import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, CARD_ICON_NAMES, DEFAULT_CARD_ICON } from './Card'

/**
 * Controls must be explicit: Card spreads HTMLAttributes, so autodocs otherwise
 * floods the panel and `iconTrue` / `iconName` never show as usable Figma controls.
 */
const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Card — Figma `2142:11380`. Use **iconTrue** to show/hide the icon and **iconName** to pick from the Icons catalog (same list as Figma INSTANCE_SWAP).',
      },
    },
    controls: {
      include: [
        'heading',
        'body',
        'assetType',
        'variant',
        'direction',
        'iconTrue',
        'iconName',
        'showButton',
        'buttonLabel',
        'secondaryButtonLabel',
      ],
    },
  },
  args: {
    heading: 'Title',
    body: 'Body text for whatever you’d like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.',
    assetType: 'icon' as const,
    variant: 'stroke' as const,
    direction: 'horizontal' as const,
    iconTrue: true,
    iconName: DEFAULT_CARD_ICON,
    showButton: true,
    buttonLabel: 'Button',
    secondaryButtonLabel: '',
  },
  argTypes: {
    heading: { control: 'text' },
    body: { control: 'text' },
    assetType: {
      control: { type: 'select' },
      options: ['icon', 'image'],
    },
    variant: {
      control: { type: 'select' },
      options: ['stroke', 'default'],
    },
    direction: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    iconTrue: {
      name: 'iconTrue',
      description: 'Figma IconTrue — turn the icon on or off',
      control: { type: 'boolean' },
      table: { category: 'Icon' },
    },
    iconName: {
      name: 'iconName',
      description: 'Figma Icon — Icons catalog (INSTANCE_SWAP)',
      control: { type: 'select' },
      options: [...CARD_ICON_NAMES],
      table: { category: 'Icon' },
    },
    showButton: {
      control: { type: 'boolean' },
    },
    buttonLabel: { control: 'text' },
    secondaryButtonLabel: { control: { type: 'text' } },
    icon: { table: { disable: true }, control: false },
    image: { table: { disable: true }, control: false },
    children: { table: { disable: true }, control: false },
    className: { table: { disable: true }, control: false },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const IconStrokeHorizontal: Story = {
  args: { secondaryButtonLabel: '' },
}

export const IconOff: Story = {
  args: { iconTrue: false, secondaryButtonLabel: '' },
}

export const IconStar: Story = {
  args: { iconName: 'Star', iconTrue: true, secondaryButtonLabel: '' },
}

export const IconStrokeVertical: Story = {
  args: { direction: 'vertical', secondaryButtonLabel: '' },
}

export const IconDefaultHorizontal: Story = {
  args: { variant: 'default', secondaryButtonLabel: '' },
}

export const ImageStrokeHorizontal: Story = {
  args: { assetType: 'image', iconTrue: false, secondaryButtonLabel: '' },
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
