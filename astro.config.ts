import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://www.jose-torreblanca.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()]
})
