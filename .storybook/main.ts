import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-onboarding',
    '@chromatic-com/storybook',
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  framework: {
    name: '@storybook/nextjs-vite',
    options: {},
  },
  // Avoid Vite copying public/docs into its own output.
  viteFinal: async config => ({ ...config, publicDir: false }),
  staticDirs: [
    { from: '../public/img', to: '/img' },
    { from: '../public/assets', to: '/assets' },
  ],
};
export default config;
