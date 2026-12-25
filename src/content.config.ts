import { defineCollection, z } from "astro:content"
import { glob } from "astro/loaders"

const posts = defineCollection({
  loader: glob({
    pattern: "**/index.md",
    base: "./src/posts",
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().nullable().optional(),
    img: z.string().nullable().optional(),
    description: z.string().nullable().optional(),
    keywords: z.string().nullable().optional(),
    tags: z.array(z.string()).nullable().optional(),
    blog: z.boolean().default(false),
  }),
})

export const collections = { posts }
