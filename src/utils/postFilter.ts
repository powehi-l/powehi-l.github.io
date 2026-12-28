import type { CollectionEntry } from "astro:content";

export type KnowledgeSection =
  | "reflections"
  | "notes"
  | "books"
  | "moc"
  | "other";

/**
 * Determines whether a post is eligible to be listed/rendered.
 * Excludes drafts, private notes, and entries with `publish: false`.
 * Intentionally avoids build-machine future-date filtering so UTC CI runners
 * never hide same-day Asia/Shanghai entries.
 */
export function postFilter({ data }: CollectionEntry<"posts">): boolean {
  if (data.draft === true) return false;
  if (data.private === true) return false;
  if (data.publish === false) return false;
  return true;
}

export function getPostSection(filePath: string | undefined): KnowledgeSection {
  if (!filePath) return "other";
  const normalized = filePath
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/^content\//, "");
  const first = normalized.split("/")[0];
  if (
    first === "reflections" ||
    first === "notes" ||
    first === "books" ||
    first === "moc"
  ) {
    return first;
  }
  return "other";
}

export function isSubIndex(filePath: string | undefined): boolean {
  if (!filePath) return false;
  return /\/index\.(md|mdx)$/i.test(filePath.replace(/\\/g, "/"));
}
