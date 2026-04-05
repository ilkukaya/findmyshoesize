import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://findmyshoesize.netlify.app',
  integrations: [tailwind()],
});
