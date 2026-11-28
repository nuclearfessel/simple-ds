import type { StorybookConfig } from '@storybook/react-vite'
import { mergeConfig } from 'vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-docs'],
  framework: '@storybook/react-vite',
  async viteFinal(config) {
    // GitHub Pages project site: https://nuclearfessel.github.io/simple-ds/
    const base =
      process.env.STORYBOOK_BASE_PATH ||
      (process.env.GITHUB_ACTIONS ? '/simple-ds/' : '/')
    return mergeConfig(config, { base })
  },
}

export default config
