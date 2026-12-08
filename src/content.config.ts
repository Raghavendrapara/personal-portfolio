import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Case studies. Add a Markdown file to src/content/projects/ and it appears on the
// homepage, at /projects/<file-name>, in the sitemap and in the RSS feed.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    name: z.string(),
    blurb: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    order: z.number().default(99),
    stack: z.string(),
    tags: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    abstract: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
