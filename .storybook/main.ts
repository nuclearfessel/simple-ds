import type { StorybookConfig } from '@storybook/react-vite'
import remarkGfm from 'remark-gfm'
import { mergeConfig } from 'vite'
import { remarkFenceChrome } from './remarkFenceChrome.mjs'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  staticDirs: ['./static'],
  addons: [
    '@storybook/addon-a11y',
    {
      name: '@storybook/addon-docs',
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm, remarkFenceChrome],
          },
        },
      },
    },
  ],
  framework: '@storybook/react-vite',
  async viteFinal(config) {
    // GitHub Pages project site: https://nuclearfessel.github.io/simple-ds/
    const base =
      process.env.STORYBOOK_BASE_PATH ||
      (process.env.GITHUB_ACTIONS ? '/simple-ds/' : '/')
    return mergeConfig(config, {
      base,
      // Prevent build output from thrashing the running Storybook Vite server
      // (causes "Error loading dynamically imported module" mid-session).
      server: {
        watch: {
          ignored: ['**/storybook-static/**'],
        },
      },
    })
  },
}

export default config
