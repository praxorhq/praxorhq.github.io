import { defineCollection, type CollectionEntry } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const articles = defineCollection({
  loader: glob({ pattern: '*.mdoc', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    crumb: z.string(),
    description: z.string(),
    // в lead бывают ссылки, это HTML
    lead: z.string(),
    date: z.iso.date(),
    modified: z.iso.date().optional(),
    read: z.number(),
    about: z.array(z.string()).default([]),
    related: z.array(z.string()).default([]),
  }),
})

export const collections = { articles }

export type Article = CollectionEntry<'articles'>
