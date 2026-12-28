---
title: "界面字体排版笔记（Notes by Cuvii）"
description: "整理自 Notes by Cuvii《字体排版》：层级与亲密性、行宽行高、断行、字体挑选、中英混排、字号体系与字体加载实践"
type: note
maturity: "生长中"
source: "https://cuvii.dev/notes/zh/typography/"
created: 2026-12-27
updated: 2026-12-27
tags:
  - 设计
  - 字体排版
  - 前端
aliases:
  - "字体排版 / Notes by Cuvii"
  - "界面字体排版笔记"
draft: false
---

## 来源信息

- 原文：[字体排版 / Notes by Cuvii](https://cuvii.dev/notes/zh/typography/)
- 系列入口：[Notes by Cuvii](https://cuvii.dev/notes/zh/)（涵盖 Token、色彩、字体排版、图标、布局、组件、信息架构、Wording、反馈、动效、与 AI 协作、精修清单与资源）

> [!quote] 核心理念
> 2006 年，Oliver Reichenstein 在 iA 发表了《Web Design is 95% Typography》。二十年后的今天，数字产品里大部分信息还是靠文字传递。不加图片、色块和装饰线，比例、间距与明暗就已经决定了页面的结构和阅读节奏。
>
> 排版的本质是信息传递和注意力分配；「截至 2026 年 12 月，AI 写页面时还是喜欢大量用分隔线，算是典型的 AI slop。我在自己的 `AGENTS.md` 里禁用了分隔线，要求用间距来区分。」

## 一、排版与层级

- **控制变量，避免过度强调**：字号、字重、颜色等样式，与缩进、位置、间距等空间关系主要用于建立层级，不必同时叠加。处处强调反而看不出重点。
- **用距离区分归属（亲密性 / Proximity）**：相关内容排得近，无关区块隔得远。收紧标题下方、放宽标题上方（例如小标题上方 `22px`、下方 `6px`），即便字号、字重与颜色和正文完全一致，也能一眼分辨归属。
- **内紧外松**：例如设置面板里每项标题和说明只隔 `4px`，相邻两项之间隔开 `24px`，不用分隔线也能分清分组。

## 二、行宽、行高与版面灰度

- **控制舒适行宽**：
  - 中文正文：约 `640px` 或 `40ic`（16px 下每行约 40 个汉字；`1ic` 取汉字「水」的宽度，随字号等比缩放）。
  - 英文正文：约 `45ch–65ch`（两到三遍小写字母表，16px Inter 约 `450–660px`；Tailwind Typography 默认用 `65ch`）。
- **行高随行宽与字号调整**：
  - 行宽越宽，视线回扫距离越长，行高需相应放宽以免串行。
  - 行高写成**无单位倍数**随字号缩放。大标题不宜沿用正文的 `1.5` 倍行高（会显得发散），需要压得更紧凑。
  - 容器若设了 `overflow: hidden` 且行高过紧，字母降部（`g`、`y`、`p`、`q`、`j`）可能被裁切。
- **字距（Tracking）与字偶距（Kerning）**：
  - 大标题字号大、空隙显眼，宜收紧字距（如 `letter-spacing: -0.03em`）。
  - 全大写小标签原本紧凑，适当拉宽（如 `0.09em`）更易辨认。
  - 字距统一调节整段字符间隔；字偶距由字体设计师针对特定字母对（如 `AWAY`、`To`）微调。
- **版面灰度（Typographic color）与字重**：
  - 行高窄、字重大的段落远看更深；拉宽行高或调低字重会让整块文字更轻盈。
  - 可变字体（Variable font）可在 `400` 与 `500` 之间连续微调（如 Linear 正文字重用 `450`）。
  - macOS 上 `-webkit-font-smoothing: antialiased` 会关闭字体平滑，使深色背景上的文字显得更细、更淡。

## 三、段落排版与断行

- **Rag 与贪心算法**：浏览器默认逐行贪心断行（first-fit），可能导致行尾突然凹陷或呈台阶状。两端对齐（`text-align: justify`）则可能把过多空白塞进少数词距里。
- **实用 CSS 控制**：
  - 不换行空格 `&nbsp;`：把必须同行的短词或数值单位绑在一起（如 `128&nbsp;GB`）。
  - 标题断行：`text-wrap: balance` 让多行标题长度尽量均衡（落地页短标题则按句意手动换行）。
  - 正文断行：`text-wrap: pretty` 优化末行，尽量减少单个孤字（Runt）。
- **精细断行工具参考**：左对齐段落可用 Good Rag，两端对齐可用 Justif（均按整段优化断行）。

## 四、挑选字体与视觉大小

- **挑选原则**：不要只看官网超大标题样张，要放到正文与 UI 密度下检查整体灰度与小字号辨识度（如 `I/l/1`、`r+n` 与 `m` 是否易混）。需要数字对齐时使用等宽字体，或给比例字体加 `font-variant-numeric: tabular-nums`。
- **Cuvii 推荐字体清单**：
  - **无衬线体**（产品 UI 起点推荐 Inter / Geist）：Inter、Geist、Söhne、Allo、PP Neue Montreal、Suisse Int'l
  - **衬线体**：Halant、Lora、Newsreader、Tiempos Text、PP Editorial New、Season Mix、ABC Arizona Serif、Signifier
  - **等宽字体**：Berkeley Mono、Söhne Mono、Paper Mono、Operator Mono、MonoLisa（折中长文阅读：iA Writer Duo / Quattro）
- **字号与视觉大小（x-height）**：
  - CSS 字号指字身框（em square）边长；西文视觉大小主要看小写字母 x 字高（例如同为 `16px`，Inter x 字高约 `8.7px`，Halant 仅 `7.3px`）。
  - 正文中穿插行内代码时，等宽字体通常更宽更重，调小 1–2px（如 `16px` 正文配 `14px` 代码）观感更协调。

## 五、中英混排细节

- **中西比例校准**：单独混排两款中西文字体时，常见英文偏小、偏低或偏粗（思源宋体专门放大了内置西文，Apple SF Pro SC 则略微缩小了汉字），可适当放大西文字号并微调字重。
- **中西间距**：按《中文排版需求》建议不宜超过 1/4 汉字宽度（日文称「四分アキ」）。
  - 手敲空格兼容性最好，但宽度受字体影响且复制时会带走空格。
  - 现代浏览器可用 CSS `text-autospace: normal`（Chrome 140、Safari 18.4、Firefox 145 起支持）自动留白，无需修改原文。
- **全角标点居中**：末尾全角句号右侧自带大半个字宽的空白，居中标题时会把视觉重心推偏，固定文案下可将句号排除在居中宽度外。
- **中文断行**：固定文案（如落地页）可在宽/中/窄屏下检查，对会被拆开的关键词酌情加 `white-space: nowrap`；动态列表与用户输入交给浏览器默认换行；数值与单位仍推荐用 `&nbsp;` 绑定。

## 六、产品 UI 字号体系

- 信息密集型桌面工具往往在 `11px–16px` 之间划分得比 Tailwind 默认（`12/14/16px`）更细：
  - **Craft Agents**：`11px–16px` 每 `1px` 一档，再往上仅 `20px`（设置页标题）与 `30px`（衬线大标题）。
  - **Linear**：常规 `15px`，往下细分为 `13px`、`12px`、`11px`。
- **Cuvii 起手四档**：先用 `11px`、`13px`、`14px`、`15px` 搭起界面，再依内容密度微调字号与行高。

## 七、字体加载与性能

- **减少闪烁与布局偏移（CLS）**：`font-display: swap` 会先用后备字体再替换为网页字体（产生 FOUT）。可在 `@font-face` 中用 `size-adjust`、`ascent-override`、`descent-override` 校准后备字体字宽和行高，贴近网页字体（Safari 27.3 才完整支持后两者，旧版仅支持 `size-adjust`）。
- **中文字体体积优化**：
  - 固定文案页面：按实际用到字符裁出子集（Subset）。
  - 持续更新的内容站：配合 `unicode-range` 按码位分片按需下载。
  - 小坑提醒：即便只出现一个汉字（如英文页面语言切换按钮里的「中」），若套用中文网页字体也会触发整个分片下载；单独指定系统字体或做成 SVG 即可省下该请求。

## 延伸参考资料

- *Practical Typography — Summary of key rules*（Matthew Butterick）
- *Web Typography*（Richard Rutter）
- *Font size is useless; let's fix it*（Nikita Prokopov）
- *Inter*（Rasmus Andersson）
- *Invisible Work of Typography*（Anmoldeep）
- *How browsers break lines*（Preet Suthar）
- *Better typography with text-wrap pretty*（Jen Simmons, WebKit）
- 《中文排版需求》（W3C）
- 《Apple 官网排版细节鉴赏》（SkyWT）

## 相关链接

- [[notes/index|知识总结]]
- [[learning-and-thinking|学习与观察 MOC]]
