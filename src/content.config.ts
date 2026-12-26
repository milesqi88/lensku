import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    locale: z.enum(['en', 'zh', 'ja']),
    order: z.number().default(100),
    tool: z.enum(['browser', 'lab', 'ast', 'runtime', 'spider', 'skills', 'general']).default('general'),
    draft: z.boolean().default(false),
    updatedAt: z.string().optional(),
    video: z
      .object({
        src: z.string().optional(),
        youtube: z.string().optional(),
        bilibili: z.string().optional(),
        poster: z.string().optional(),
        duration: z.string().optional(),
        uploadDate: z.string().optional(),
        title: z.string().optional(),
        description: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { docs };
