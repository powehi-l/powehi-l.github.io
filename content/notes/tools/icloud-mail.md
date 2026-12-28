---
title: "iCloud Mail 工具"
description: "自托管 iCloud 隐藏邮箱管理与 API 取码服务记录"
type: note
created: 2026-11-12
updated: 2026-11-12
tags:
  - 工具
  - 效率
aliases:
  - "iCloud Mail"
  - "iCloud Mail 工具"
draft: false
---

> 把 iCloud 隐藏邮箱管理、邮件接收和 API 取码放进一个控制面板。自托管 · 多主号 · 邮箱池 · 按需收件。

## 基本信息

- **项目**：[t508708/icloud-mail](https://github.com/t508708/icloud-mail)
- **GitHub Star**：≈ 92（2026-11 实时）
- **定位**：自托管 iCloud 隐藏邮箱管理 / 邮箱池 / API 取码服务
- **语言**：Go；基于 [mangobubu/icloud-api](https://github.com/mangobubu/icloud-api) 的二开版本（来源与许可见 NOTICE.md）
- **许可证**：MIT
- **当前版本**：v0.2.9

## 主要作用

集中管理 iCloud 隐藏邮箱、自动补充地址库存，或为工具接入收件与验证码 API：

- **多主号统一管理**：一个面板管多个 iCloud 主号，Apple 风格界面，深浅色主题
- **隐藏邮箱批量管理**：同步地址、搜索筛选、批量创建与删除
- **自动补充地址**：定时自动创建计划，新旧双通道各自按额度工作
- **项目邮箱池**：为不同项目签发 Pool Key，提供领取 / 确认使用 / 续租 / 释放 / 退役接口
- **链接与 API 取码**：每个邮箱独立取件入口；支持 `+tag` 邮件归入根邮箱
- **按需接收邮件**：访问取件链接或 API 时触发增量读取，省请求

## Docker 部署

要求 Docker Engine、Compose v2、Git，建议 ≥2 核 / 4 GB 内存，支持 AMD64 / ARM64。

```bash
git clone --depth 1 https://github.com/t508708/icloud-mail.git
cd icloud-mail
cp -n .env.example .env

docker compose pull
docker compose up -d --wait
docker compose ps
```

**打开控制面板**（后台地址 `http://127.0.0.1:8788/admin/`，用户名 `admin`）：

```bash
docker compose exec -T icloud-api cat /app/keys/admin-password
```

远程服务器需 SSH 隧道：`ssh -N -L 127.0.0.1:8788:127.0.0.1:8788 USER@SERVER`

**接入邮箱**：面板添加主号 → 配置收件 → 连接 Apple → 同步地址 → 复制取件链接或加入邮箱池。
直连 iCloud IMAP 收件用 **Apple App 专用密码**，与管理隐藏邮箱的账户密码分开配置。

## API 取码示例

```bash
curl -H 'Authorization: Bearer ***' \
  https://HOST/api/v1/otp
```

## 适合我的场景

- 需要一个自建服务来集中管理 iCloud 隐藏邮箱、获取验证码
- 想给自己写的工具接入收件/取码 API，不想靠邮箱阅读器
- 多账号邮箱池管理、自动补充库存

## ⚠️ 注意

- 需要具备隐藏邮箱功能的 Apple 账户；连接 Apple 需主号收件凭据
- 凭据（每邮箱独立 API Key / IMAP 密码 / OAuth）存于本服务，注意本机安全
- 更新前备份数据库、密钥与邮件归档；建议保持单实例

## 相关链接

- [[notes/tools/index|工具与 Agent 实践]]
