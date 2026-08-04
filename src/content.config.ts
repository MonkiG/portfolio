import { defineCollection, z } from 'astro:content'
import { glob } from 'astro/loaders'

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['es', 'en']).default('en'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
})

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      // Shared id across locales for the same project (language switch + pairing).
      linkKey: z.string(),
      repo: z.string().url(),
      homepage: z.string().url().optional(),
      stack: z.array(z.string()).default([]),
      vibecoded: z.boolean().default(false),
      // Opt-in: set to true to generate a dedicated detail page for this project.
      detailPage: z.boolean().default(false),
      order: z.number().default(0),
      cover: image().optional(),
      publishDate: z.date().optional(),
    }),
})

export const collections = { blog, projects }
