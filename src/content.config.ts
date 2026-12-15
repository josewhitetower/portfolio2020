import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    link: z.url().optional(),
    place: z.string().optional(),
    start: z.string(),
    end: z.string(),
    order: z.number(),
    stack: z.array(z.string())
  })
})

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      kind: z.enum(['case-study', 'side-project']),
      summary: z.string(),
      year: z.string().optional(),
      order: z.number(),
      stack: z.array(z.string()),
      image: image().optional(),
      imageAlt: z.string().optional(),
      links: z.array(z.object({ label: z.string(), href: z.url() })).default([])
    })
})

export const collections = { experience, work }
