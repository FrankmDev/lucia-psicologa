import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    metaTitle: z.string(),
    metaDescription: z.string(),
    category: z.string(),
    categoryLabel: z.string(),
    dateISO: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    modifiedISO: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    readTime: z.string(),
    excerpt: z.string(),
    imageAlt: z.string(),
    keywords: z.array(z.string()),
    status: z.enum(['published', 'draft']).default('published'),
    pendingApprovals: z.array(z.string()).default([]),
    sources: z.array(z.object({
      title: z.string(),
      publisher: z.string(),
      url: z.url(),
    })),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

const servicePages = defineCollection({
  loader: glob({ base: './src/content/services', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.literal('draft'),
    pendingApprovals: z.array(z.enum([
      'alcance-clinico',
      'modalidad',
      'disponibilidad',
      'duracion',
      'tarifas',
      'credenciales',
    ])),
  }),
});

export const collections = { blog, servicePages };
