import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writeups' }),
  schema: z.object({
    title: z.string(),
    incidentId: z.string().optional(),
    category: z.string(),
    date: z.string(),
    publishedAt: z.coerce.date(),
    summaryId: z.string(),
    summaryEn: z.string(),
    tags: z.array(z.string()),
    difficulty: z.string().optional(),
    flagRedacted: z.string().optional(),
    spoilerNoteId: z.string().optional(),
    spoilerNoteEn: z.string().optional(),
  }),
});

export const collections = { writeups };
