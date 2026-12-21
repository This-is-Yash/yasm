// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tina from '@tinacms/astro/integration';

const configuredSite =
  process.env.SITE_URL || process.env.PUBLIC_SITE_URL || undefined;

// https://astro.build/config
export default defineConfig({
  ...(configuredSite ? { site: configuredSite } : {}),
  output: 'server',
  adapter: cloudflare({
    imageService: 'passthrough',
    prerenderEnvironment: 'node',
  }),
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      defaultColor: false,
    },
  },
  integrations: [tina()],
});
