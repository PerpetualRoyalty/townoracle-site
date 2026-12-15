import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),          // unique meta description, 120–160 chars
    answer: z.string(),               // two-sentence plain answer shown at top
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Doug Liles'),
    tag: z.string(),
    readMinutes: z.number(),
    oldSlug: z.string().optional(),   // legacy Wix /post/<slug>, for redirects
  }),
});

export const collections = { posts };
