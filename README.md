# Powlery's Home

基于 **AstroPaper**（Astro + Tailwind CSS + Pagefind）搭建的个人数字花园与知识库，同时兼容 **Obsidian 日常写作**、**AI 辅助整理** 与 **GitHub Pages 自动发布**。

## 目录结构与隐私边界

```text
.
├── content/                # Obsidian Vault 根目录（全部笔记所在处）
│   ├── index.md            # Vault 欢迎页说明
│   ├── reflections/        # 个人感悟与复盘（公开）
│   ├── books/              # 阅读书架与读书笔记（公开）
│   ├── notes/              # 可复用的知识总结、课程笔记与工具实践（公开）
│   ├── moc/                # 主题索引地图 MOC（公开）
│   ├── assets/             # 图片与附件
│   ├── inbox/              # 临时草稿/素材（Git 跟踪，网站不发布）
│   ├── private/            # 本地私密区（Git 忽略，网站不发布）
│   └── templates/          # 笔记模板（Obsidian 与 AI 共用）
├── src/                    # AstroPaper 站点源码（页面、组件、样式、双链插件、i18n）
├── public/                 # 静态资源（favicon.svg、default-og.png；pagefind/ 为构建产物已忽略）
├── scripts/                # 知识库巡检与新建脚本
├── .github/workflows/      # GitHub Pages 自动构建与部署工作流
├── AGENTS.md               # 给 AI 看的知识库维护规范
├── astro-paper.config.ts   # 站点标题、域名、作者与功能开关配置
└── astro.config.ts         # Astro、Markdown（双链 + Callout）与字体配置
```

| 位置 / 标记 | 是否进入 Git | 是否发布到网站 | 说明 |
| --- | --- | --- | --- |
| `content/private/` | 否 | 否 | 真正敏感的个人记录，只保存在本机 |
| `content/inbox/` | 是 | 否 | 公开向的临时草稿箱（勿放隐私） |
| `draft: true` / `private: true` / `publish: false` | 是 | 否 | 暂不发布的草稿（若仓库公开仍可被 Git 看见） |
| 其余板块 | 是 | 是 | 经过整理的公开知识库内容 |

## 在 Obsidian 中使用

1. 打开 Obsidian → **打开本地仓库（Open folder as vault）** → 选择本仓库下的 **`content/`** 目录。
2. 推荐设置：
   - **文件与链接**：新附件默认位置设为 `assets`；打开「使用 Wiki 链接」。
   - **核心插件 → 模板**：模板文件夹位置设为 `templates`，日期格式设为 `YYYY-MM-DD`。

## 和 AI 一起维护

直接把你的想法、书摘、链接或零散笔记发给 AI（并说清楚是否私密），AI 会遵循 [`AGENTS.md`](AGENTS.md) 自动完成分类、套用模板、补齐标签、连接 `[[双链]]`、更新书单/主题索引并执行巡检。

## 常用命令

```bash
npm run dev       # 启动本地实时预览（http://localhost:4321）
npm run build     # 类型检查 + 构建到 dist/ + 生成 Pagefind 全文搜索索引
npm run preview   # 预览已构建的 dist/ 站点（含完整搜索体验）
npm run kb:check  # 巡检元数据、标签、重复别名与断链（不输出私密文件名）
npm run kb:new -- reflection my-thought "我的感悟"   # 快速新建笔记
npm run kb:new -- book principles "原则"             # 快速新建读书笔记
npm run kb:new -- private diary "仅自己看"           # 在私密区新建笔记
```

## 自动部署（GitHub Pages）

每次推送至 `main` 或 `master` 分支时，`.github/workflows/deploy.yml` 会自动执行 `npm ci` → `npm run kb:check` → `npm run build` 并部署 `dist/` 到 GitHub Pages（线上地址：**https://powehi-l.github.io/**）。
