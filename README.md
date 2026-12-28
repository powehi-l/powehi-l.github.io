# Powlery's Home

基于 **Quartz 4** 搭建的个人数字花园与知识库，同时兼容 **Obsidian 日常写作**、**AI 辅助整理** 与 **GitHub Pages 自动发布**。

## 目录结构与隐私边界

```text
.
├── content/                # Obsidian Vault 根目录（全部笔记所在处）
│   ├── index.md            # 网站首页
│   ├── reflections/        # 个人感悟与复盘（公开）
│   ├── books/              # 阅读书架与读书笔记（公开）
│   ├── notes/              # 可复用的知识总结与概念卡片（公开）
│   ├── moc/                # 主题索引地图 MOC（公开）
│   ├── assets/             # 图片与附件
│   ├── inbox/              # 临时草稿/素材（Git 跟踪，网站不发布）
│   ├── private/            # 本地私密区（Git 忽略，网站不发布）
│   └── templates/          # 笔记模板（Obsidian 与 AI 共用）
├── quartz/                 # Quartz 4 站点引擎与自定义隐私过滤插件
├── scripts/                # 知识库巡检与新建脚本
├── .github/workflows/      # GitHub Pages 自动构建与部署工作流
├── AGENTS.md               # 给 AI 看的知识库维护规范
├── quartz.config.ts        # 站点标题、主题配色、中文字体与过滤配置
└── quartz.layout.ts        # 页面布局、目录排序与首页组件配置
```

| 位置 / 标记 | 是否进入 Git | 是否发布到网站 | 说明 |
| --- | --- | --- | --- |
| `content/private/` | 否 | 否 | 真正敏感的个人记录，只保存在本机 |
| `content/inbox/` | 是 | 否 | 公开向的临时草稿箱（勿放隐私） |
| `draft: true` / `publish: false` | 是 | 否 | 暂不发布的草稿（若仓库公开仍可被 Git 看见） |
| 其余板块 | 是 | 是 | 经过整理的公开知识库内容 |

## 在 Obsidian 中使用

1. 打开 Obsidian → **打开本地仓库（Open folder as vault）** → 选择本仓库下的 **`content/`** 目录。
2. 推荐设置：
   - **文件与链接**：新附件默认位置设为 `assets`；打开「使用 Wiki 链接」。
   - **核心插件 → 模板**：模板文件夹位置设为 `templates`，日期格式设为 `YYYY-MM-DD`。
   - **外观 / 检索**：可在「排除文件」中按需保留 `private/` 正常检索（它在本地始终可用）。

## 和 AI 一起维护

直接把你的想法、书摘、链接或零散笔记发给 AI（并说清楚是否私密），AI 会遵循 [`AGENTS.md`](AGENTS.md) 自动完成分类、套用模板、补齐标签、连接 `[[双链]]`、更新书单/主题索引并执行巡检。

## 常用命令

```bash
npm run dev       # 本地构建并启动实时预览（http://localhost:8080）
npm run build     # 生成静态网站到 public/
npm run kb:check  # 巡检元数据、标签、重复别名与断链（不输出私密文件名）
npm run kb:new -- reflection my-thought "我的感悟"   # 快速新建笔记
npm run kb:new -- book principles "原则"             # 快速新建读书笔记
npm run kb:new -- private diary "仅自己看"           # 在私密区新建笔记
```

## 发布到 GitHub Pages

1. 将本仓库推送到你的 GitHub 仓库（`main` 或 `master` 分支均可）。
2. 打开 `quartz.config.ts`，将 `baseUrl` 改为你的实际地址：
   - 若使用项目子路径仓库：`"<github用户名>.github.io/<仓库名>"`
   - 若绑定了自定义域名或 `<用户名>.github.io` 根仓库：填写对应域名（不带 `https://`）
3. 在 GitHub 仓库页面进入 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
4. 之后每次 `git push`，`.github/workflows/deploy.yml` 会自动执行 `npm run kb:check` → `npx quartz build` 并发布到 GitHub Pages。
