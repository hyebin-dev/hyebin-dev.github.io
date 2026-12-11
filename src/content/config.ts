import { defineCollection, z } from "astro:content";
const posts = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(["java","spring","database","algorithm","cs","backend","devops","troubleshooting","projects","retrospective"]),
    tags: z.array(z.string()).default([]),
    date: z.coerce.date().optional(),
    repo: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { posts };
