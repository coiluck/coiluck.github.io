import { defineCollection } from 'astro:content';
import { z } from 'astro/zod'
import { glob } from 'astro/loaders';
import { basename, dirname } from 'node:path';

const posts = defineCollection({
  loader: glob({
    pattern: "**/*.md",
    base: "./src/content/posts",
    generateId: ({ entry, data }) => {
      const folder = dirname(entry);
      const id = basename(entry, '.md');
      const match = id.match(/^(\d{4}-\d{2}-\d{2})-/);
      // これで `blog/2` みたいになりうる数字のみのファイルも落ちる
      if (!match) throw new Error(`[invalid post] fileName must start with YYYY-MM-DD-: ${entry}`);

      const idDate = match[1];
      if (idDate !== data.date) throw new Error(`[invalid post] fileName must match the frontmatter date: ${entry}`);
      if (idDate.slice(0, 4) !== folder) throw new Error(`[invalid post] folder name must match the fileName year: ${entry}`);
      return id;
    }
  }),
  schema: z.object({
    title: z.string(),
    date: z.iso.date(),
    tags: z.array(z.string().regex(/^[a-zA-Z_-]+$/)).default([]),
    status: z.enum(['public', 'unlisted', 'unpublished']).optional().default('public'),
    custom_excerpt: z.string().optional(),
  }),
});

const works = defineCollection({
  loader: glob({
    pattern: "**/*.{yaml,yml}",
    base: "./src/content/works"
  }),
  schema: z.array(z.object({
    title: z.string(),
    description: z.string(),
    published_date: z.date(),
    updated_date: z.date().optional(),
    tags: z.array(z.string()).default([]),
    url: z.string(),
  })),
});

const links = defineCollection({
  loader: glob({
    pattern: "**/*.{yaml,yml}",
    base: "./src/content/links"
  }),
  schema: z.array(z.object({
    name: z.string(),
    link: z.url(),
    banner: z.string().optional(),
  })),
});

export const collections = { posts, works, links };