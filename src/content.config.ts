import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import config from "@/config";

export const CONTENT_PATH = "content";
export const BLOG_PATH = CONTENT_PATH;

const posts = defineCollection({
  loader: glob({
    pattern: [
      "reflections/**/*.md",
      "books/**/*.md",
      "notes/**/*.md",
      "moc/**/*.md",
      "!reflections/index.md",
      "!books/index.md",
      "!notes/index.md",
      "!moc/index.md",
      "!**/_*.md",
    ],
    base: `./${CONTENT_PATH}`,
  }),
  schema: ({ image }) =>
    z
      .object({
        author: z.string().default(config.site.author),
        title: z.string(),
        description: z.string().optional(),
        pubDatetime: z.coerce.date().optional(),
        modDatetime: z.coerce.date().optional().nullable(),
        created: z.coerce.date().optional(),
        updated: z.coerce.date().optional().nullable(),
        featured: z.boolean().optional(),
        draft: z.boolean().optional(),
        private: z.boolean().optional(),
        publish: z.boolean().optional(),
        tags: z.array(z.string()).optional(),
        type: z.string().optional(),
        aliases: z.array(z.string()).optional(),
        maturity: z.string().optional(),
        source: z.string().optional(),
        status: z.string().optional(),
        rating: z.number().optional(),
        finished: z.union([z.string(), z.date()]).optional(),
        takeaway: z.string().optional(),
        ogImage: image().or(z.string()).optional(),
        canonicalURL: z.string().optional(),
        hideEditPost: z.boolean().optional(),
        hideToc: z.boolean().optional(),
        timezone: z
          .string()
          .optional()
          .transform(tz => tz || undefined),
      })
      .transform(data => {
        const pubDatetime =
          data.pubDatetime ?? data.created ?? new Date("2026-01-01");
        const modDatetime = data.modDatetime ?? data.updated ?? null;
        const tags = data.tags && data.tags.length > 0 ? data.tags : ["未分类"];
        const isDraft = Boolean(
          data.draft === true || data.private === true || data.publish === false
        );
        return {
          ...data,
          description: data.description ?? "",
          pubDatetime,
          modDatetime,
          tags,
          draft: isDraft,
        };
      }),
});

const sections = defineCollection({
  loader: glob({
    pattern: [
      "reflections/index.md",
      "books/index.md",
      "notes/index.md",
      "moc/index.md",
    ],
    base: `./${CONTENT_PATH}`,
  }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional().default(""),
    created: z.coerce.date().optional(),
    updated: z.coerce.date().optional().nullable(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    ogImage: z.string().optional(),
    canonicalURL: z.string().optional(),
  }),
});

/**
 * Books you own, readable under /books/read/ while running `npm run dev`.
 * The files are git-ignored, and any other command loads nothing, so the text
 * can't reach the repository or a published build.
 */
const library = defineCollection({
  loader: import.meta.env.DEV
    ? glob({ pattern: "*/*.md", base: `./${CONTENT_PATH}/private/library` })
    : { name: "library-dev-only", load: async ({ store }) => store.clear() },
  schema: z.object({
    book: z.string(),
    bookTitle: z.string(),
    title: z.string(),
    order: z.number(),
    part: z.string().optional(),
    guide: z.string().optional(),
  }),
});

export const collections = { posts, sections, pages, library };
