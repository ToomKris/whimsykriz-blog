import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics } from './topics';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    // The word in the title to show handwritten. Left empty, the last word is used.
    handwritten: z.string().nullish(),
    date: z.coerce.date(),
    topic: z.enum(topics.map((t) => t.name) as [string, ...string[]]),
    // The writing screen saves an empty value when no photo is picked.
    cover: z.string().nullish(),
    coverAlt: z.string().nullish(),
    // The main photo then shows only in the lists of posts, not at the top of the post.
    textFirst: z.boolean().nullish(),
    draft: z.boolean().nullish(),
    // Marks the empty stand-in posts, which say "your photo" where a photo goes.
    placeholder: z.boolean().nullish(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: z.string().nullish(),
    place: z.string().nullish(),
    summary: z.string().nullish(),
    link: z.string().nullish(),
    draft: z.boolean().nullish(),
    placeholder: z.boolean().nullish(),
  }),
});

export const collections = { posts, events };
