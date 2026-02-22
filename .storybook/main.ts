import type { StorybookConfig } from '@storybook/web-components-vite';

const config: StorybookConfig = {
  framework: '@storybook/web-components-vite',
  stories: ['../stories/**/*.stories.ts'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  docs: {
    autodocs: 'tag'
  },
  viteFinal: async (viteConfig) => {
    const basePath = process.env.STORYBOOK_BASE_PATH;
    if (basePath) {
      viteConfig.base = basePath;
    }

    return viteConfig;
  }
};

export default config;
