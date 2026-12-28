import { getRelativeLocaleUrl } from "astro:i18n";
import { CONTENT_PATH } from "@/content.config";
import config from "@/config";

function normalizeContentPath(
  id: string,
  filePath: string | undefined
): string {
  const raw = (filePath || id).replace(/\\/g, "/").replace(/^\.\//, "");
  const prefix = `${CONTENT_PATH}/`;
  const withoutPrefix = raw.startsWith(prefix) ? raw.slice(prefix.length) : raw;
  return withoutPrefix
    .replace(/\.(md|mdx)$/i, "")
    .replace(/\/index$/i, "")
    .replace(/^\/+|\/+$/g, "");
}

function getPostSlugPath(id: string, filePath: string | undefined): string {
  return normalizeContentPath(id, filePath);
}

/**
 * Returns the slug-only path for use as a route param in `getStaticPaths`.
 * Handles nested `index.md` files (e.g. `content/notes/generative-se/index.md` → `/notes/generative-se`).
 */
export function getPostSlug(id: string, filePath: string | undefined): string {
  return `/${getPostSlugPath(id, filePath)}`;
}

/**
 * Returns a fully navigable URL for use in `<a href>` and RSS links.
 */
export function getPostUrl(
  id: string,
  filePath: string | undefined,
  locale: string | undefined = config.site.lang
): string {
  return getRelativeLocaleUrl(locale, `posts/${getPostSlugPath(id, filePath)}`);
}
