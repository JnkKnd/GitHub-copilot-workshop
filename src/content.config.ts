import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const playbook = defineCollection({
  loader: glob({ base: './src/content/playbook/ja', pattern: '*.md' }),
  schema: z.looseObject({
    title: z.string(),
    summary: z.string(),
    icon: z.string(),
    color: z.enum(['cyan', 'magenta', 'amber', 'green']),
    order: z.number(),
    category: z.enum(['introduction', 'plan', 'develop', 'review', 'secure', 'operate', 'administration']),
  }),
});

export const collections = { playbook };
