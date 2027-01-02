import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // The big line on the project's ad. Keep it under about 8 words.
    tagline: z.string(),
    summary: z.string(),
    points: z.array(z.string()).max(3),
    kind: z.string(),
    role: z.string(),
    order: z.number(),
    // Background of the ad. Pick a light colour: the text on it is dark.
    color: z.string().regex(/^#[0-9a-f]{6}$/i),
    // Drawn screen used until real screenshots are added.
    placeholder: z.enum(['inbox', 'invoice', 'schedule']).default('inbox'),
    // Names must match src/data/skills.ts to be linked in the skills section.
    tools: z.array(z.string()),
    // Shows a "Sample project" label. Remove it once the project is real.
    sample: z.boolean().default(false),
    demoUrl: z.url().optional(),
    codeUrl: z.url().optional(),
  }),
});

export const collections = { projects };
