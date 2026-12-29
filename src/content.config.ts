import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const common = z.object({
  title: z.string().trim().min(1).max(110),
  description: z.string().max(220).optional(),
  pubDate: z.coerce.date(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
});

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: ({ image }) => common.extend({
    category: z.enum(['Guides','Teamwork','Product']).default('Guides'),
    author: z.string().max(80).optional(),
    featured: z.boolean().default(false),
    heroImage: image().optional(),
    heroImageAlt: z.string().trim().max(240).optional(),
    heroImageCaption: z.string().max(240).optional(),
  }).refine(data => !data.heroImage || data.heroImageAlt, {
    path: ['heroImageAlt'], message: 'Describe your cover image.',
  }),
});

const changelog = defineCollection({
  loader: glob({ base: './src/content/changelog', pattern: '**/*.md' }),
  schema: ({ image }) => common.extend({
    version: z.string().max(30).optional(),
    kind: z.enum(['New','Improvement','Fix']).default('New'),
    heroImage: image().optional(),
    heroImageAlt: z.string().trim().max(240).optional(),
  }).refine(data => !data.heroImage || data.heroImageAlt, {
    path: ['heroImageAlt'], message: 'Describe your cover image.',
  }),
});

export const collections = { blog, changelog };
