import { defineConfig } from 'astro/config';

// Static site. URLs have no trailing slash and no .html (Vercel cleanUrls),
// matching the URLs of the previous Tilda site exactly.
export default defineConfig({
  site: 'https://trybloyalty.ma',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
});
