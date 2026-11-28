import type { Preview } from '@storybook/react-vite'
import { useEffect } from 'react'
import '../src/styles/generated/tokens.css'
import '../src/styles/type-rhythm.css'
import { BackToTop } from './BackToTop'
import { DocsContainer } from './DocsContainer'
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
    docs: {
      container: DocsContainer,
      toc: {
        headingSelector: 'h2, h3',
        title: 'On this page',
      },
      canvas: {
        // Expanded source on large foundation galleries (color ramps, type
        // scale) stalls Docs on a spinner. Keep source collapsed by default.
        sourceState: 'hidden',
      },
    },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Get started',
          'Guidelines',
          ['Naming', 'Spacing and rhythm', 'Writing style'],
          'Foundations',
          [
            'Overview',
            'Color',
            ['Primitives', 'Semantic'],
            'Spacing',
            'Radius',
            'Typography',
            'Stroke & icon',
          ],
          'Components',
          [
            'Overview',
            'Button',
            'ButtonDanger',
            'ButtonGroup',
            'CheckboxField',
            'IconButton',
            'InputField',
            'RadioField',
            'SelectField',
            'SwitchField',
            'Tag',
            'TextareaField',
            'TextLink',
          ],
          'Forms',
          [
            'Overview',
            'Contact',
            'Forgot Password',
            'Log In',
            'Newsletter',
            'Register',
            'Shipping',
          ],
          'Sections',
          ['Overview', 'Card grids', 'Chrome', 'Heroes', 'Pages', 'Panels'],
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

      return (
        <>
          <Story />
          <BackToTop />
        </>
      )
    },
  ],
}

export default preview
