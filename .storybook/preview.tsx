import type { Preview } from '@storybook/react-vite'
import { useLayoutEffect } from 'react'
import '../src/styles/generated/tokens.css'
import '../src/styles/type-rhythm.css'
import { DocsContainer } from './DocsContainer'
import { DocsMdxCode, DocsMdxPre } from './DocsCodeBlock'
import { simpleDsTheme } from './theme'
import './storybook.css'

// Semantic color tokens (including card borders) only resolve under data-theme.
if (typeof document !== 'undefined' && !document.documentElement.getAttribute('data-theme')) {
  document.documentElement.setAttribute('data-theme', 'sds-light')
}

const preview: Preview = {
  // HTML-attribute booleans (e.g. InputHTMLAttributes.disabled) show as
  // "Set boolean" until a value exists. Seed false + force the same toggle
  // used on Button Primary / showLabel.
  args: {
    disabled: false,
  },
  argTypes: {
    disabled: {
      control: 'boolean',
    },
  },
  parameters: {
    layout: 'centered',
    controls: {
      // Never prompt to write control tweaks back into CSF.
      disableSaveFromUI: true,
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: simpleDsTheme,
      container: DocsContainer,
      // Figma Code Block: Toolbar by default; fence meta `minimal` → Minimal.
      components: {
        pre: DocsMdxPre,
        code: DocsMdxCode,
      },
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
          ['Naming', 'Spacing and rhythm', 'Writing style', 'Composition'],
          'Foundations',
          [
            'Overview',
            'Color',
            ['Primitives', 'Semantic'],
            'Iconography',
            'Radius',
            'Spacing',
            'Stroke & icon',
            'Typography',
          ],
          'Components',
          [
            'Overview',
            'Accordion',
            'Button',
            'ButtonDanger',
            'ButtonGroup',
            'Card',
            'CheckboxField',
            'DateInputField',
            'DatePickerField',
            'Dialog',
            'Flex',
            'FlexItem',
            'Footer',
            'Header',
            'IconButton',
            'Image',
            'InputField',
            'Menu',
            'MenuItem',
            'Navigation',
            'Notification',
            'Pagination',
            'RadioField',
            'Search',
            'SelectField',
            'SliderField',
            'SwitchField',
            'Tabs',
            'Tag',
            'TextareaField',
            'TextLink',
            'Tooltip',
          ],
          'Examples',
          ['Overview'],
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

      // Sync during render so Canvas picks up toolbar changes before paint.
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme)
      }

      useLayoutEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
      }, [theme])

      return <Story />
    },
  ],
}

export default preview
