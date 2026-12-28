import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    kind: z.string(),
    order: z.number(),
    visual: z.enum(['inbox', 'invoice', 'schedule']),
    tools: z.array(z.string()),
    // Shows a "Sample project" label. Remove it once the project is real.
    sample: z.boolean().default(false),
    demoUrl: z.url().optional(),
    codeUrl: z.url().optional(),
  }),
});

export const collections = { projects };
