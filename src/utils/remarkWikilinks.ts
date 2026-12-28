import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_DIR = path.resolve(process.cwd(), "content");
const PUBLIC_SECTIONS = new Set(["reflections", "books", "notes", "moc"]);
const TOP_INDEX_SLUGS = new Set([
  "reflections/index",
  "books/index",
  "notes/index",
  "moc/index",
]);
const SKIP_NODE_TYPES = new Set(["code", "inlineCode", "link", "html"]);
const WIKILINK_RE = /(!?)\[\[([^\]\n]+)\]\]/g;
const ATTACHMENT_EXT_RE = /\.(png|jpe?g|gif|webp|avif|svg)$/i;

type MdastNode = {
  type: string;
  value?: string;
  url?: string;
  alt?: string | null;
  children?: MdastNode[];
};

let cachedLookup: Map<string, string> | null = null;

function walkMarkdownFiles(dir: string, relBase = ""): string[] {
  let entries: fs.Dirent[];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return [];
  }
  const results: string[] = [];
  for (const entry of entries) {
    if (entry.name.startsWith(".") || entry.name.startsWith("_")) continue;
    const full = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walkMarkdownFiles(full, rel));
    } else if (entry.isFile() && /\.(md|mdx)$/i.test(entry.name)) {
      results.push(rel);
    }
  }
  return results;
}

function addKey(map: Map<string, string>, rawKey: unknown, url: string) {
  const key = String(rawKey ?? "")
    .trim()
    .toLowerCase();
  if (!key || map.has(key)) return;
  map.set(key, url);
}

function buildLookup(): Map<string, string> {
  if (cachedLookup) return cachedLookup;
  const map = new Map<string, string>();
  map.set("index", "/");

  const allFiles: string[] = [];
  for (const section of PUBLIC_SECTIONS) {
    allFiles.push(...walkMarkdownFiles(path.join(CONTENT_DIR, section), section));
  }

  for (const rel of allFiles) {
    const fullPath = path.join(CONTENT_DIR, rel);
    let data: Record<string, unknown> = {};
    try {
      const raw = fs.readFileSync(fullPath, "utf8");
      data = (matter(raw).data ?? {}) as Record<string, unknown>;
    } catch {
      continue;
    }

    if (
      data.draft === true ||
      data.draft === "true" ||
      data.private === true ||
      data.private === "true" ||
      data.publish === false ||
      data.publish === "false"
    ) {
      continue;
    }

    const slugNoExt = rel.replace(/\.(md|mdx)$/i, "");
    const cleanSlug = slugNoExt.replace(/\/index$/i, "");
    const isTopIndex = TOP_INDEX_SLUGS.has(slugNoExt.toLowerCase());
    const isAnyIndex = /\/index$/i.test(slugNoExt);
    const url = isTopIndex ? `/${cleanSlug}/` : `/posts/${cleanSlug}/`;

    addKey(map, slugNoExt, url);
    addKey(map, cleanSlug, url);
    addKey(map, rel, url);

    if (!isAnyIndex) {
      addKey(map, path.posix.basename(slugNoExt), url);
    }
    if (typeof data.title === "string") {
      addKey(map, data.title, url);
    }
    if (Array.isArray(data.aliases)) {
      for (const alias of data.aliases) {
        addKey(map, alias, url);
      }
    }
  }

  cachedLookup = map;
  return map;
}

function slugifyHeading(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\p{L}\p{N}_-]+/gu, "");
}

function resolveTarget(lookup: Map<string, string>, rawTarget: string): string | null {
  const cleaned = rawTarget
    .trim()
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/\.md$/i, "")
    .replace(/\/+$/, "")
    .toLowerCase();
  if (!cleaned) return null;
  if (lookup.has(cleaned)) return lookup.get(cleaned)!;
  const base = path.posix.basename(cleaned);
  if (base !== "index" && lookup.has(base)) return lookup.get(base)!;
  return null;
}

function transformText(value: string, lookup: Map<string, string>): MdastNode[] | null {
  WIKILINK_RE.lastIndex = 0;
  if (!WIKILINK_RE.test(value)) return null;
  WIKILINK_RE.lastIndex = 0;

  const nodes: MdastNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = WIKILINK_RE.exec(value)) !== null) {
    const [full, bang, inner] = match;
    if (match.index > lastIndex) {
      nodes.push({ type: "text", value: value.slice(lastIndex, match.index) });
    }

    const parts = inner.split(/\\?\|/);
    const rawDest = (parts[0] ?? "").trim();
    const explicitAlias = parts.length > 1 ? parts.slice(1).join("|").trim() : "";

    const hashIdx = rawDest.indexOf("#");
    const targetPart = (hashIdx >= 0 ? rawDest.slice(0, hashIdx) : rawDest).trim();
    const headingPart = hashIdx >= 0 ? rawDest.slice(hashIdx + 1).trim() : "";

    if (bang === "!" && ATTACHMENT_EXT_RE.test(targetPart)) {
      const fileName = path.posix.basename(targetPart.replace(/\\/g, "/"));
      nodes.push({
        type: "image",
        url: `/assets/${fileName}`,
        alt: explicitAlias || fileName,
      });
    } else {
      const baseUrl = resolveTarget(lookup, targetPart);
      const display =
        explicitAlias ||
        (headingPart ? `${targetPart} #${headingPart}` : targetPart) ||
        full;

      if (baseUrl) {
        const href = headingPart
          ? `${baseUrl}#${slugifyHeading(headingPart)}`
          : baseUrl;
        nodes.push({
          type: "link",
          url: href,
          children: [{ type: "text", value: display }],
        });
      } else {
        // Keep clean display text when target isn't in public lookup
        nodes.push({ type: "text", value: display });
      }
    }

    lastIndex = match.index + full.length;
  }

  if (lastIndex < value.length) {
    nodes.push({ type: "text", value: value.slice(lastIndex) });
  }
  return nodes;
}

function walkNode(node: MdastNode, lookup: Map<string, string>) {
  if (!node.children || SKIP_NODE_TYPES.has(node.type)) return;
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === "text" && typeof child.value === "string") {
      const replacement = transformText(child.value, lookup);
      if (replacement) {
        node.children.splice(i, 1, ...replacement);
        i += replacement.length - 1;
      }
    } else if (!SKIP_NODE_TYPES.has(child.type)) {
      walkNode(child, lookup);
    }
  }
}

export function remarkWikilinks() {
  return (tree: MdastNode) => {
    const lookup = buildLookup();
    walkNode(tree, lookup);
  };
}
