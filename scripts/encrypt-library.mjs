#!/usr/bin/env node
/**
 * Encrypts the books in content/private/library/ into public/vault/, which the
 * /books/private page unlocks. Only ciphertext leaves the private folder.
 *
 * The passphrase is generated on the first run and kept in the git-ignored
 * private folder. Delete that file to get a new passphrase, then rerun.
 */
import fs from "node:fs/promises"
import path from "node:path"
import { createMarkdownProcessor } from "@astrojs/markdown-remark"
import { globby } from "globby"
import matter from "gray-matter"
import { deriveKey, open, seal } from "../src/utils/vault.ts"

const LIBRARY = path.resolve("content/private/library")
const KEY_FILE = path.join(LIBRARY, ".vault-passphrase")
const OUT = path.resolve("public/vault")
const ITERATIONS = 600_000
const ALPHABET = "abcdefghjkmnpqrstvwxyz0123456789" // 32 symbols, 5 bits each

const readOrNull = file => fs.readFile(file, "utf8").catch(() => null)

function newPassphrase() {
  const chars = [...crypto.getRandomValues(new Uint8Array(30))].map(b => ALPHABET[b % 32])
  return chars.join("").match(/.{5}/g).join("-")
}

async function inlineImages(html, dir) {
  const parts = html.split(/(<img [^>]*>)/)
  for (const [i, tag] of parts.entries()) {
    if (!tag.startsWith("<img ")) continue
    // Astro leaves local images as __ASTRO_IMAGE_='{"src":...}' for its bundler.
    const raw = /__ASTRO_IMAGE_="([^"]*)"/.exec(tag)?.[1]
    const attrs = raw
      ? JSON.parse(raw.replace(/&#x22;|&quot;/g, '"').replace(/&#x26;|&amp;/g, "&"))
      : { src: /src="([^"]*)"/.exec(tag)?.[1], alt: /alt="([^"]*)"/.exec(tag)?.[1] ?? "" }
    const file = path.resolve(dir, decodeURIComponent(attrs.src))
    if (!file.startsWith(dir + path.sep)) throw new Error("Image outside its book folder")
    const type = /\.png$/i.test(file) ? "png" : "jpeg"
    const data = (await fs.readFile(file)).toString("base64")
    parts[i] = `<img alt="${attrs.alt.replace(/"/g, "&quot;")}" src="data:image/${type};base64,${data}">`
  }
  return parts.join("")
}

const files = await globby("*/*.md", { cwd: LIBRARY })
if (files.length === 0) throw new Error("No books found in the private library")

let passphrase = (await readOrNull(KEY_FILE))?.trim()
const created = !passphrase
if (created) {
  passphrase = newPassphrase()
  await fs.writeFile(KEY_FILE, passphrase + "\n", { mode: 0o600 })
}
if (passphrase.length < 24) throw new Error("Passphrase too short: use at least 24 random characters")

const oldMeta = created ? null : await readOrNull(path.join(OUT, "meta.json"))
const meta = oldMeta
  ? JSON.parse(oldMeta)
  : {
      salt: Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64"),
      iterations: ITERATIONS,
    }
const key = await deriveKey(passphrase, meta)
const processor = await createMarkdownProcessor({ syntaxHighlight: false })

const chapters = []
for (const rel of files) {
  const file = path.join(LIBRARY, rel)
  const { data, content } = matter(await fs.readFile(file, "utf8"))
  const { code, metadata } = await processor.render(content)
  chapters.push({
    order: data.order,
    book: data.book,
    entry: { title: data.title, bookTitle: data.bookTitle, part: data.part ?? "", guide: data.guide },
    body: {
      html: await inlineImages(code, path.dirname(file)),
      headings: metadata.headings.filter(h => h.slug !== "footnote-label").map(h => [h.slug, h.text]),
    },
  })
}
chapters.sort((a, b) => a.book.localeCompare(b.book) || a.order - b.order)

const output = new Map()
const index = chapters.map((c, i) => ({ id: String(i + 1).padStart(3, "0"), ...c.entry }))
output.set("index", JSON.stringify(index))
chapters.forEach((c, i) => output.set(index[i].id, JSON.stringify(c.body)))

await fs.rm(OUT, { recursive: true, force: true })
await fs.mkdir(OUT, { recursive: true })
await fs.writeFile(path.join(OUT, "meta.json"), JSON.stringify(meta) + "\n")
let bytes = 0
for (const [name, text] of output) {
  const sealed = await seal(key, name, text)
  const target = path.join(OUT, `${name}.bin`)
  await fs.writeFile(target, sealed)
  const back = await fs.readFile(target)
  if ((await open(key, name, new Uint8Array(back).buffer)) !== text) throw new Error(`Round trip failed: ${name}`)
  bytes += sealed.length
}

process.stdout.write(
  `Encrypted ${chapters.length} chapters (${(bytes / 1e6).toFixed(1)} MB) into public/vault/\n` +
    (created ? "A new passphrase was saved in the private library folder.\n" : "Reused the existing passphrase.\n"),
)
