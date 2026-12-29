import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const entries = defineCollection({
  loader: glob({
    base: "./src/content",
    pattern: "{blog,thoughts,projects}/**/*.{md,mdx}",
  }),
  schema: z.object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    publishedAt: z.coerce.date(),
    category: z.string().trim().min(1).default("其他"),
    draft: z.boolean().default(false),
  }),
});
export const collections = { entries };
