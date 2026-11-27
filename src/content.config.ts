import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown file per post in src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Projects: one Markdown file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    context: z.string(),
    // When the project started; the Projects page is sorted newest first.
    date: z.coerce.date(),
    // Optional end: a date or "present".
    end: z.union([z.literal('present'), z.coerce.date()]).optional(),
    // Optional text shown instead of the dates, e.g. "Fall 2026".
    when: z.string().optional(),
    tech: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    link: z.string().url().optional(),
    linkLabel: z.string().default('Website'),
    // Featured projects are pinned to the top of the Projects page.
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// Photo albums: one Markdown file per album in src/content/albums/.
// The file name must match a folder in src/photos/ that holds the pictures.
const albums = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/albums' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    // File name of the cover photo; defaults to the first photo.
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, albums };
