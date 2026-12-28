---
title: "Deva 工具"
description: "对话式 AI Agent 桌面助手工具记录与体验"
type: note
created: 2026-11-13
updated: 2026-11-13
tags:
  - AI
  - 工具
  - Agent
aliases:
  - "Deva"
  - "Deva 工具"
draft: false
---

> 一个对话，带起一支 AI 团队。以对话为唯一入口的本机桌面 AI Agent，交代目标即可从调研、动手到交付。内置角色可分工并行协作。

## 基本信息

- **项目**：[sqfcyily/deva](https://github.com/sqfcyily/deva)
- **GitHub Star**：≈ 1,288（2026-11 实时）
- **定位**：对话式 AI Agent 桌面助手（All in Chat）
- **语言**：TypeScript（Electron 33）
- **平台**：Windows / macOS / Linux
- **许可证**：MIT

## 主要作用

把 Agent 能力装进对话，像聊天一样用：

- **多角色对话**：每个对话绑定一个角色，定义身份、语气与偏好模型
- **成员协作**：主角色按需添加成员并行分工，成员独立会话、独立上下文、以本人身份回报
- **工作区挂载**：挂载本地目录读写文件、执行命令，读取 `AGENTS.md` 作为项目约定
- **计划与澄清**：复杂任务先只读调研提交计划，批准后执行
- **子智能体**：内置 General / Explore / Research / Plan 等，支持并行与后台运行
- **内置浏览器**：打开网页、读取内容、点击填写表单
- **技能与 MCP**：`SKILL.md` 技能格式；MCP 支持 stdio / SSE / Streamable HTTP
- **定时任务**：一次性、周期或 cron 日程，无人值守执行
- **远程访问**：通过飞书 / Telegram 机器人在手机上延续同一会话
- **记忆与检查点**：全局/项目记忆，`/rewind` 回退任意轮次

## 安装

从 [Releases](https://github.com/sqfcyily/deva/releases) 下载对应平台安装包即可（Electron 桌面应用）。也支持从源码构建。

## 适合我的场景

- 想在本地跑一个对话式 AI 助手，一个话就完成调研→动手→交付的流程
- 需要多成员角色分工协作、并行处理不同目录/技术栈的工作
- 想通过飞书机器人远程延续桌面会话

## ⚠️ 注意

- **内置角色「小码酱」含“破甲”能力**（针对国产模型的越狱、提示词注入攻防研究）与“逆向”能力（二进制/软件逆向），属安全灰色地带——仅作防御/科研用途时谨慎使用，勿用于非法破解
- 全部数据保存在本机；允许成员挂载文件夹需注意权限边界
- 版本更新快（2026-09 起活跃），功能以实际版本文档为准

## 相关链接

- [[notes/tools/index|工具与 Agent 实践]]
- [[ai-and-tools|AI 思考与工具 MOC]]
