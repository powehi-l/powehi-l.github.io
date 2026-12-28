---
title: "claude-swap 工具"
description: "Claude Code 多账号切换、自动轮换避免速率限制与用量看板工具笔记"
type: note
created: 2026-11-12
updated: 2026-11-12
tags:
  - AI
  - 工具
  - Agent
aliases:
  - "claude-swap"
  - "claude-swap 工具"
draft: false
---

> 一个在多个 Claude Code 账号之间切换的命令行工具，自动轮换账号避免速率限制，带用量看板和并行会话。

## 基本信息

- **项目**：[realiti4/claude-swap](https://github.com/realiti4/claude-swap)
- **GitHub Star**：≈ 4.6k（2026-11 实时）
- **定位**：Claude Code 多账号管理 / 速率限制轮换 / 用量可视化
- **平台**：macOS、Linux、Windows；支持 Claude Code CLI 和 VS Code 扩展

## 主要作用

用多个 Claude 账号轮流干活，避免被速率限制（rate limit）卡住：

- **多账号切换**：不用退出登录就在账号间切换，手动或自动
- **自动轮换**：监控用量，快触发限制前（默认 90%）自动切到配额最多的账号
- **用量看板**：实时查看每个账号的计划、5 小时/7 天用量与重置时间
- **并行会话**：不同目录绑定不同账号，同时跑多个会话
- **交互式界面**：全屏 TUI 看板，键盘驱动

## 常用命令

```bash
# 安装（uv 推荐）
uv tool install claude-swap    # 或 pipx install claude-swap

# 添加账号（在不同账号登录 Claude Code 后各执行一次）
cswap add

# 切换账号
cswap switch                    # 切到下一个
cswap switch 2                  # 切到指定槽位
cswap list                      # 用量看板

# 自动轮换（后台监控，快超限自动切换）
cswap auto
cswap auto --threshold 80       # 更早切换

# 绑定目录到账号（该目录用指定账号跑）
cswap map 2 ~/work/client-app
cswap run                       # 在当前目录用映射的账号会话模式启动
```

## 适合我的场景

- 有多个 Claude 账号，想最大化用量、避免频繁等重置
- 工作/个人账号分开，按目录自动选账号
- 需要可视化跟踪每月用量

## ⚠️ 注意

- 密码与账号凭据存本机（macOS 用钥匙串，Linux 存文件），注意本机安全
- `cswap purge` 会删除所有数据

## 相关链接

- [[notes/tools/index|工具与 Agent 实践]]
- [[ai-and-tools|AI 思考与工具 MOC]]
