import { defineContentConfig, defineCollection } from "@nuxt/content";
import { z } from "zod";

export default defineContentConfig({
  collections: {
    pages: defineCollection({
      type: "page",
      source: "*.md",
    }),
    posts: defineCollection({
      type: "page",
      source: "posts/**/*.md",
      schema: z.object({
        tags: z.array(z.string()).optional().default([]),
        image: z.string().optional(),
        date: z.coerce
          .date()
          .optional()
          .default(() =>
            new Intl.DateTimeFormat("sv", {
              timeZone: "Pacific/Honolulu",
            }).format(new Date()),
          ),
      }),
    }),
    announcements: defineCollection({
      type: "page",
      source: "announcements/**/*.md",
    }),
  },
});
