import type { Preview } from '@storybook/react-vite'
import { useEffect } from 'react'
import '../src/styles/generated/tokens.css'
import './storybook.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Components',
          [
            'Button',
            'IconButton',
            'ButtonDanger',
            'InputField',
            'TextareaField',
            'SelectField',
            'CheckboxField',
            'RadioField',
            'SwitchField',
            'Tag',
          ],
        ],
      },
    },
    backgrounds: { disable: true },
  },
  globalTypes: {
    theme: {
      description: 'SDS color theme',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'sds-light', title: 'Light', icon: 'sun' },
          { value: 'sds-dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'sds-light',
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as string) || 'sds-light'

      useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
      }, [theme])

      return <Story />
    },
  ],
}

export default preview
