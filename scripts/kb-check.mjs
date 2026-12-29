#!/usr/bin/env node
import fs from "node:fs/promises"
import path from "node:path"
import matter from "gray-matter"
import { globby } from "globby"

const CONTENT_DIR = path.resolve(process.cwd(), "content")

function toPosix(p) {
  return p.split(path.sep).join("/")
}

function normalizeTag(tag) {
  return String(tag).trim()
}

function extractWikilinks(markdown) {
  // Remove fenced code blocks and inline code spans before scanning wikilinks
  const withoutFences = markdown.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~/g, "")
  const withoutInlineCode = withoutFences.replace(/`[^`\n]*`/g, "")
  const matches = []
  const re = /!?\[\[([^\]\n]+)\]\]/g
  let m
  while ((m = re.exec(withoutInlineCode)) !== null) {
    const raw = m[1].trim()
    // Strip display alias (handles escaped \| inside markdown tables too)
    const beforeAlias = raw.split(/\\?\|/)[0].trim()
    // Strip heading/block anchor
    const target = beforeAlias.split("#")[0].trim()
    if (!target) continue
    // Ignore obvious image/attachment embeds
    if (/\.(png|jpe?g|gif|webp|avif|svg|pdf|mp3|mp4|wav|zip)$/i.test(target)) continue
    matches.push(target)
  }
  return matches
}

function addLookupKey(map, key, slug) {
  const k = String(key ?? "").trim().toLowerCase()
  if (!k) return
  if (!map.has(k)) map.set(k, new Set())
  map.get(k).add(slug)
}

async function main() {
  const files = (
    await globby("**/*.md", {
      cwd: CONTENT_DIR,
      ignore: [".obsidian/**", "assets/**"],
      dot: false,
    })
  ).map(toPosix)

  const counts = {
    reflections: 0,
    books: 0,
    notes: 0,
    moc: 0,
    inbox: 0,
    private: 0,
    templates: 0,
    library: 0,
    drafts: 0,
  }
  const tagCounts = new Map()
  const lookup = new Map()
  const aliasOwners = new Map()
  const publishableNotes = []
  const errors = []
  const warnings = []

  for (const rel of files) {
    const fullPath = path.join(CONTENT_DIR, rel)
    const topDir = rel.includes("/") ? rel.split("/")[0] : ""
    const baseName = path.posix.basename(rel, ".md")
    const slug = rel.replace(/\.md$/i, "")

    if (topDir === "private") {
      // Security: never print private filenames or contents
      counts.private += 1
      continue
    }
    if (topDir === "library") {
      // Published book chapters: validated by the Astro content schema instead.
      counts.library += 1
      continue
    }
    if (topDir === "templates") {
      counts.templates += 1
      continue
    }
    if (topDir === "inbox") {
      counts.inbox += 1
      continue
    }

    const raw = await fs.readFile(fullPath, "utf8")
    let parsed
    try {
      parsed = matter(raw)
    } catch (err) {
      errors.push(`[frontmatter] ${rel}: YAML 解析失败 (${err.message})`)
      continue
    }

    const fm = parsed.data ?? {}
    const isDraft = fm.draft === true || fm.draft === "true"
    const isPrivate = fm.private === true || fm.private === "true"
    const isUnpublished = fm.publish === false || fm.publish === "false"
    const isSectionIndex = baseName.toLowerCase() === "index"
    const isReadme = baseName.toLowerCase() === "readme"

    if (isDraft || isUnpublished) {
      counts.drafts += 1
    }

    if (isPrivate) {
      warnings.push(
        `[privacy] ${rel}: 标记了 private: true，但位于 content/private/ 之外；若 Git 仓库公开，请移入 content/private/ 以防提交到 Git`,
      )
    }

    if (!isSectionIndex && !isReadme && Object.prototype.hasOwnProperty.call(counts, topDir)) {
      counts[topDir] += 1
    }

    // Register lookup targets for wikilink resolution
    addLookupKey(lookup, slug, slug)
    addLookupKey(lookup, rel, slug)
    addLookupKey(lookup, baseName, slug)
    if (isSectionIndex && slug.includes("/")) {
      addLookupKey(lookup, path.posix.dirname(slug), slug)
    }
    if (fm.title) {
      addLookupKey(lookup, fm.title, slug)
    }
    if (Array.isArray(fm.aliases)) {
      for (const alias of fm.aliases) {
        const a = String(alias).trim()
        if (!a) continue
        addLookupKey(lookup, a, slug)
        const key = a.toLowerCase()
        if (!aliasOwners.has(key)) aliasOwners.set(key, [])
        aliasOwners.get(key).push(rel)
      }
    }

    const tags = Array.isArray(fm.tags) ? fm.tags.map(normalizeTag).filter(Boolean) : []
    for (const tag of tags) {
      tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1)
    }

    const isPublishable = !isDraft && !isPrivate && !isUnpublished
    if (isPublishable) {
      publishableNotes.push({ rel, slug, body: parsed.content })
    }

    // Required metadata checks for regular publishable notes
    if (isPublishable && !isSectionIndex && !isReadme) {
      if (!fm.title || !String(fm.title).trim()) {
        errors.push(`[meta] ${rel}: 缺少 title`)
      }
      if (!fm.created) {
        errors.push(`[meta] ${rel}: 缺少 created 日期`)
      }
      if (tags.length === 0) {
        errors.push(`[meta] ${rel}: 缺少 tags（至少 1 个标签）`)
      }
    }
  }

  // Duplicate aliases check
  for (const [aliasKey, owners] of aliasOwners.entries()) {
    const uniqueOwners = [...new Set(owners)]
    if (uniqueOwners.length > 1) {
      warnings.push(`[alias] 重复别名 "${aliasKey}": ${uniqueOwners.join(", ")}`)
    }
  }

  // Unresolved wikilinks check across publishable content
  for (const note of publishableNotes) {
    const links = extractWikilinks(note.body)
    for (const rawTarget of links) {
      const normalized = rawTarget.replace(/\.md$/i, "").replace(/\/+$/, "").toLowerCase()
      const base = path.posix.basename(normalized)
      if (!lookup.has(normalized) && !lookup.has(base)) {
        warnings.push(`[wikilink] ${note.rel}: 未找到双链目标 [[${rawTarget}]]`)
      }
    }
  }

  // Print summary
  console.log("=== Powlery's Home 知识库巡检 ===")
  console.log(
    [
      `感悟 (reflections): ${counts.reflections}`,
      `书籍 (books): ${counts.books}`,
      `总结 (notes): ${counts.notes}`,
      `索引 (moc): ${counts.moc}`,
      `收件箱 (inbox): ${counts.inbox}`,
      `私密区 (private): ${counts.private} (仅统计数量)`,
      `电子书 (library): ${counts.library}`,
      `草稿/未发布: ${counts.drafts}`,
    ].join(" | "),
  )

  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10)
  if (topTags.length > 0) {
    console.log("常用标签:", topTags.map(([t, c]) => `#${t}(${c})`).join(" "))
  }

  if (warnings.length > 0) {
    console.log(`\n警告 (${warnings.length}):`)
    for (const w of warnings) console.log(`  - ${w}`)
  }

  if (errors.length > 0) {
    console.error(`\n错误 (${errors.length}):`)
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(1)
  }

  console.log("\n✅ 巡检通过（0 错误）")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
