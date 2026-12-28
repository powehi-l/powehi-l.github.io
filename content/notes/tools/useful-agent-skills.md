---
title: "好用 Skill 合集"
description: "个人实测好用的开源 Agent Skills 记录与推荐"
type: note
created: 2026-09-21
updated: 2026-09-22
tags:
  - AI
  - 工具
  - Agent
aliases:
  - "Agent Skills 合集"
draft: false
---

个人用过的、觉得很好用的 Agent Skills 记录。方便日后回顾与推荐。

## find-skills

- **一句话**：帮你发现并安装开源 agent skills 的入口。
- **项目**：[vercel-labs/skills](https://github.com/vercel-labs/skills)（find-skills）
- **核心**：以 `npx skills` 为包管理，`find`（搜索）→ `add`（安装）→ `update`（更新），配合 [skills.sh](https://skills.sh/) 排行榜挑选。
- **我为什么记它**：安装生态里几乎所有 skill 都从这入口开始，是“找 skill”的敲门砖。已安装 ✅

## ponytail

- **一句话**：He says nothing. He writes one line. It works.
- **项目**：[DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail)，GitHub Star ≈ 143k ✅（2026-09 实时 143.2k）
- **主要作用**：代码量减少约 54%（最高可达 94%）· 成本降低约 20% · 速度提升约 27% · 100% 安全。
- **推荐理由**：非常形象、让人印象深刻——一个留马尾辫的程序员，话少人狠，用最少的代码完成工作。

## i-have-adhd

- **一句话**：ADHD-friendly outputs. No ADHD diagnosis needed!
- **项目**：[ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd)，GitHub Star ≈ 49.3k（2026-09 实时）
- **主要作用**：让 code agent 更直接地回答你的问题，防止它把答案埋没在长篇大论里。
- **推荐理由**：非常形象、让人印象深刻，让 code agent 的回答简洁明了（不过可能有点不尊重 ADHD 患者）。已安装 ✅

## karpathy-guidelines

- **一句话**：源于 Andrej Karpathy 对 LLM 编程陷阱观察的行为准则，减少常见编码失误。
- **项目**：[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)，GitHub Star ≈ 214k（2026-09 实时）
- **主要作用**：四原则——先思考再编码（不要假设、暴露困惑、给出权衡）、简单优先（最小可用代码、杜绝过度设计）、外科手术式改动（只动必须改的）、目标驱动执行（定义可验证成功标准并循环验证）。
- **推荐理由**：直接针对 LLM 最常见的几类问题——乱假设、过度复杂化、误改无关代码、缺乏可验证目标。和 ponytail 的“极简”理念相通，但更强调**严谨与谨慎**。已安装 ✅

---

> 维护：随时补充新的好用 Skill。

## 相关链接

- [[notes/tools/index|工具与 Agent 实践]]
- [[agent-bootstrap-guide|Agent 环境引导文档]]
- [[ai-and-tools|AI 思考与工具 MOC]]
