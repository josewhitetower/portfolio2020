import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://jose-torreblanca.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()]
})
