import type { Meta, StoryObj } from '@storybook/react-vite'
import { Image, type ImageAspect } from './Image'

const SAMPLE_SRC =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <rect width="800" height="600" fill="#2c2c2c"/>
      <rect x="80" y="80" width="640" height="440" rx="24" fill="#434343"/>
      <text x="400" y="320" text-anchor="middle" fill="#f5f5f5" font-family="system-ui,sans-serif" font-size="32">Sample</text>
    </svg>`,
  )

function AspectDemo({ aspect }: { aspect: ImageAspect }) {
  return (
    <div className="sds-demo-frame" style={{ maxWidth: '28rem' }}>
      <Image aspect={aspect} alt="Decorative sample" src={SAMPLE_SRC} />
    </div>
  )
}

const meta = {
  title: 'Components/Image',
  component: Image,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Aspect-aware image primitive. Composition guide `3051:11901`. Fixed aspects use `aspect-ratio` and cover; `natural` keeps intrinsic sizing with max-width 100%.',
      },
    },
  },
  args: {
    aspect: 'natural',
    alt: 'Decorative sample',
    src: SAMPLE_SRC,
  },
  argTypes: {
    aspect: {
      control: 'select',
      options: ['1-1', '16-9', '4-3', 'fill', 'natural'],
    },
  },
} satisfies Meta<typeof Image>

export default meta
type Story = StoryObj<typeof meta>

export const Natural: Story = {
  render: () => <AspectDemo aspect="natural" />,
}

export const Fill: Story = {
  render: () => <AspectDemo aspect="fill" />,
}

export const Aspect1_1: Story = {
  name: '1:1',
  render: () => <AspectDemo aspect="1-1" />,
}

export const Aspect16_9: Story = {
  name: '16:9',
  render: () => <AspectDemo aspect="16-9" />,
}

export const Aspect4_3: Story = {
  name: '4:3',
  render: () => <AspectDemo aspect="4-3" />,
}