# Powlery's Home — AI 知识库维护指南

当用户向本仓库发送个人感悟、读书笔记、摘录或知识总结时，请按本指南完成整理、归档、双链织网与检查。

## 仓库结构

- `content/reflections/` — 个人感悟、阶段复盘、生活观察（命名：`YYYY-MM-DD-<kebab-slug>.md`）
- `content/books/` — 读书笔记与书单索引（命名：`<kebab-slug>.md`；总表位于 `content/books/index.md`）
- `content/notes/` — 可复用的知识总结与概念卡片（命名：`<kebab-slug>.md`；可包含专题子目录如 `generative-se/`、`tools/`）
- `content/moc/` — 主题索引地图（命名：`<kebab-slug>.md`）
- `content/inbox/` — 未整理的临时素材（Git 跟踪，站点不发布）
- `content/private/` — **本地私密区**（`.gitignore` 忽略 + 站点 Content Collection 排除，永不进 Git 或网站）
- `content/templates/` — Obsidian 与 AI 共用的笔记模板
- `content/assets/` — 图片与附件
- `src/` — **AstroPaper (Astro)** 站点源码（页面、组件、样式、`remarkWikilinks` 双链插件与 i18n）
- `astro-paper.config.ts` / `astro.config.ts` — 站点信息、功能开关、Markdown 与字体配置
- `scripts/kb-check.mjs` — 元数据、标签、别名与双链巡检脚本
- `scripts/new-note.mjs` — 新建笔记脚手架脚本

## 隐私红线（必须严格遵守）

1. **绝不泄露或擅自移动私密内容**：不要在回复、日志或公开笔记中引用 `content/private/` 内的文件名或正文内容，也不要主动把其中的内容移出到公开目录。
2. **敏感信息默认进 `content/private/`**：若用户输入涉及个人隐私、财务、具体人际冲突或明确表示“仅自己看”，放入 `content/private/YYYY-MM-DD-<slug>.md` 并标记 `private: true`。
3. **草稿 vs 私密**：
   - 未写完但未来可公开的内容：放在对应板块并标记 `draft: true`，或先放 `content/inbox/`。
   - 真正不能公开进 GitHub 仓库的内容：必须放 `content/private/`，不要只靠 `private: true` 或 `publish: false`（若仓库为 Public，Git 仍会公开）。

## 入库标准流程（SOP）

每次收到新素材后，按顺序执行：

1. **判断分类与隐私级别**：确定属于 `reflection` / `book` / `note` / `moc` / `private` / `inbox`；拿不准是否公开时，先问用户或暂存为 `draft: true`。
2. **确定文件名与标题**：使用简短小写英文 kebab-case 文件名保证 URL 稳定；用自然的中文填写 `title` 与 `aliases` 以便 `[[双链]]` 引用。
3. **补齐标准 frontmatter**：严格参考 `content/templates/` 对应模板，至少包含 `title`、`description`、`created`、`updated`、`tags`、`aliases`、`draft`。
4. **保留用户原声，区分摘录与观点**：
   - 个人感悟优先忠实保留用户的语气与关键细节，只做结构梳理与错别字修正，避免过度“AI 腔”改写。
   - 读书笔记与知识总结要明确区分原文摘录（用 `> [!quote]` Callout）与用户自己的理解/实践。
5. **建立双链与更新索引**：
   - 先检索 `content/` 中已有相关笔记，添加 1–3 条有意义的 `[[双链]]`（优先使用 `[[slug|显示名]]` 或已注册的中文 `aliases`）。
   - 新增或更新书籍笔记后，同步更新 `content/books/index.md` 的书单表格。
   - 新增内容属于某个已有主题索引时，补进对应 `content/moc/*.md`；若同一主题累计达到 3 篇以上且尚无 MOC，主动新建一张 MOC。
6. **标签规范**：
   - 优先复用 `npm run kb:check` 输出的已有标签，每篇控制在 2–5 个。
   - 不要制造含义几乎相同的近义标签（如同时使用 `知识管理` 和 `PKM`）。
7. **校验收尾**：
   - 每次入库或调整后运行 `npm run kb:check`，确保 0 错误且无新增断链警告。
   - 若修改了 `astro.config.ts`、`astro-paper.config.ts`、`src/` 或样式文件，还需运行 `npm run build` 验证（含 `astro check`、`astro build`、`pagefind` 索引）。
