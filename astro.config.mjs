import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://teles.dev.br',
  trailingSlash: 'always',
  markdown: {
    // Code colours come from CSS variables (see src/styles/global.css), so
    // code blocks follow the site palette in both themes.
    shikiConfig: { theme: 'css-variables' },
  },
});
