# jose-torreblanca.com

Personal site of José Torreblanca, built with [Astro](https://astro.build) and TypeScript. Content is Markdown in `src/content/`; there is no CMS.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # astro check (types and content schemas)
npm run build    # static site in dist/
```

- `src/content/experience/` and `src/content/work/` hold the typed content collections (schema in `src/content.config.ts`).
- Anything in `[square brackets]` in the content is a fact still to be filled in.
- Deployed on Netlify from `master`; `netlify.toml` holds the build, headers and redirects from the old URLs.
