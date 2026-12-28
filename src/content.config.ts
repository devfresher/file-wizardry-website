import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { blogCategories } from './config/blog';
import { docSections } from './config/docs';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    section: z.enum(docSections),
    order: z.number(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/blog' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        publishedAt: z.coerce.date(),
        updatedAt: z.coerce.date().optional(),
        author: z.string(),
        category: z.enum(blogCategories),
        tags: z.array(z.string()).default([]),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        canonical: z.url().optional(),
        draft: z.boolean().default(true),
        related: z.array(z.string()).default([]),
      })
      .refine((data) => !data.cover || data.coverAlt, { message: 'cover needs coverAlt' }),
});

const examples = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/examples' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    storage: z.string(),
    packages: z.array(z.string()).default([]),
    order: z.number(),
    related: z.array(z.string()).default([]),
  }),
});

const changelog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/changelog' }),
  schema: z.object({
    version: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
  }),
});

export const collections = { docs, blog, examples, changelog };
