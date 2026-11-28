import type { Meta, StoryObj } from '@storybook/react-vite'
import { MenuItem } from '../MenuItem'
import { Menu } from './Menu'

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.5l2.2 4.6 5.1.7-3.7 3.6.9 5.1L12 15.9 7.5 17.5l.9-5.1-3.7-3.6 5.1-.7L12 3.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const meta = {
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Popover menu container for `MenuItem` rows. Figma composed menu `9762:720`.',
      },
    },
  },
  args: {
    'aria-label': 'Actions',
  },
} satisfies Meta<typeof Menu>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<StarIcon />} shortcut="⇧A" />
      <MenuItem label="Duplicate" icon={<StarIcon />} shortcut="⌘D" />
      <MenuItem label="Archive" description="Move to archive." icon={<StarIcon />} />
    </Menu>
  ),
}

export const WithDisabledItem: Story = {
  render: (args) => (
    <Menu {...args}>
      <MenuItem icon={<StarIcon />} />
      <MenuItem label="Disabled action" disabled icon={<StarIcon />} />
      <MenuItem label="Delete" icon={<StarIcon />} />
    </Menu>
  ),
}