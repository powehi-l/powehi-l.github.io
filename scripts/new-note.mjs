#!/usr/bin/env node
import fs from "node:fs/promises"
import path from "node:path"

const CONTENT_DIR = path.resolve(process.cwd(), "content")

function getToday() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, "0")
  const d = String(now.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function usage() {
  console.log("用法: npm run kb:new -- <reflection|book|note|moc|private> <slug> [title]")
  console.log("示例: npm run kb:new -- book principles 《原则》")
}

const TYPE_CONFIG = {
  reflection: {
    dir: "reflections",
    dated: true,
    render: (title, date) => `---
title: "${title}"
description: ""
type: reflection
created: ${date}
updated: ${date}
tags:
  - 个人成长
aliases: []
draft: false
---

## 背景 / 触发点



## 我的思考



## 后续行动 / 延伸思考

- [ ] 

## 相关链接

- 
`,
  },
  book: {
    dir: "books",
    dated: false,
    render: (title, date) => `---
title: "《${title.replace(/^《|》$/g, "")}》读书笔记"
description: ""
type: book
author: ""
status: "在读"
rating: 0
created: ${date}
updated: ${date}
finished: ""
takeaway: ""
tags:
  - 阅读
aliases:
  - "${title.replace(/^《|》$/g, "")}"
draft: false
---

## 核心观点

- 

> [!quote] 核心摘录
> 

## 对我的启发与实践



## 相关主题

- 
`,
  },
  note: {
    dir: "notes",
    dated: false,
    render: (title, date) => `---
title: "${title}"
description: ""
type: note
maturity: "生长中"
created: ${date}
updated: ${date}
tags:
  - 知识管理
aliases: []
draft: false
---

## 一句话定义 / 结论



## 核心要点

- 

## 示例或实践场景



## 来源与延伸阅读

- 

## 相关链接

- 
`,
  },
  moc: {
    dir: "moc",
    dated: false,
    render: (title, date) => `---
title: "${title.endsWith("MOC") ? title : `${title} MOC`}"
description: ""
type: moc
created: ${date}
updated: ${date}
tags:
  - 知识管理
aliases:
  - "${title.replace(/\s*MOC$/, "")}"
draft: false
---

## 入门与理念

- 

## 核心书籍

- 

## 关键知识卡片

- 

## 待继续探索

- 
`,
  },
  private: {
    dir: "private",
    dated: true,
    render: (title, date) => `---
title: "${title}"
created: ${date}
updated: ${date}
private: true
tags:
  - 私密
---

`,
  },
}

async function main() {
  const [, , type, rawSlug, ...titleParts] = process.argv
  if (!type || !rawSlug || !TYPE_CONFIG[type]) {
    usage()
    process.exit(1)
  }

  const slug = rawSlug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")

  if (!slug) {
    console.error("错误: slug 不能为空，建议使用小写英文与连字符（如 my-new-note）")
    process.exit(1)
  }

  const cfg = TYPE_CONFIG[type]
  const date = getToday()
  const title = (titleParts.join(" ").trim() || slug).replace(/"/g, '\\"')
  const fileName = cfg.dated ? `${date}-${slug}.md` : `${slug}.md`
  const targetDir = path.join(CONTENT_DIR, cfg.dir)
  const targetPath = path.join(targetDir, fileName)

  await fs.mkdir(targetDir, { recursive: true })
  try {
    await fs.access(targetPath)
    console.error(`错误: 文件已存在，拒绝覆盖: ${path.relative(process.cwd(), targetPath)}`)
    process.exit(1)
  } catch {
    // Expected: file does not exist
  }

  await fs.writeFile(targetPath, cfg.render(title, date), "utf8")
  console.log(`✅ 已创建: ${path.relative(process.cwd(), targetPath)}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
