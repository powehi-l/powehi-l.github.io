---
title: "私密区说明"
private: true
---

# 私密区（`content/private/`）

本目录受**双重隔离保护**：

1. **Git 隔离**：根目录 `.gitignore` 已忽略 `content/private/*`（仅保留本 `README.md`），私密文件不会被 `git add` 或推送到 GitHub。
2. **网站隔离**：`quartz.config.ts` 的 `ignorePatterns` 已排除 `private/` 与 `private/**`，即使在本地运行 `npm run build`，这里的内容也绝不会进入 `public/`。

请将日记、敏感个人感悟、财务或私人记录统一保存在此目录下。在 Obsidian 中依然可以正常检索与编辑这些笔记。
