import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    hero_heading: z.string().optional(),
    hero_subtext: z.string().optional(),
    services: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).optional(),
    mission: z.string().optional(),
    intro_text: z.string().optional(),
    location: z.string().optional(),
    phone: z.string().optional(),
    appointments: z.string().optional(),
    email: z.string().optional(),
  }),
});

export const collections = { pages };
