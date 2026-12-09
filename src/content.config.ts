import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    meta_description: z.string().optional(),
    hero_eyebrow: z.string().optional(),
    hero_heading: z.string().optional(),
    hero_subtext: z.string().optional(),
    about_heading: z.string().optional(),
    credentials: z.array(z.object({
      label: z.string(),
      detail: z.string(),
    })).optional(),
    modalities: z.array(z.string()).optional(),
    services: z.array(z.object({
      title: z.string(),
      description: z.string(),
    })).optional(),
    mission: z.string().optional(),
    faqs: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
    intro_text: z.string().optional(),
    location: z.string().optional(),
    location_note: z.string().optional(),
    phone: z.string().optional(),
    appointments: z.string().optional(),
    email: z.string().optional(),
  }),
});

export const collections = { pages };
