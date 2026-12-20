---
layout: client-guide
clientSlug: sing-box
title: sing-box 使用教程与官方资料（代理内核（非 GUI））
description: sing-box 支持系统（Windows / macOS / Linux / Android / iOS）、底层核心（sing-box 核心本体）、官方获取入口、订阅导入流程与常见问题排查。
updatedAt: 2026-12-20
---

## 开篇结论

**sing-box** 属于 **代理内核（非 GUI）**，底层运行或兼容 **sing-box 核心本体**，主要适配 **Windows / macOS / Linux / Android / iOS**。请务必注意：它是底层代理内核而非图形客户端，一般需要搭配 GUI 客户端或通过配置文件启动。

## 基础档案

| 字段 | 详情 |
| --- | --- |
| 名称 | sing-box |
| 类型 | 代理内核（非 GUI） |
| 内核 / 协议栈 | sing-box 核心本体 |
| 支持平台 | Windows / macOS / Linux / Android / iOS |
| 官方获取入口 | [点击前往官方页面](https://github.com/SagerNet/sing-box/releases) |

## 订阅导入与基础配置步骤

1. 在你所选服务商后台复制对应格式的订阅链接（**边缘节点** 等部分套餐若提供专属客户端，请优先核对后台说明）。
2. 打开 **sing-box**，进入配置/订阅管理页粘贴链接并更新。
3. 开启**规则模式**并选择离你较近、延迟稳定的常用节点。
4. 如桌面端终端或部分软件未走代理，可按需测试 **TUN 模式**。

## 常见故障快速跳转

- 订阅拉取失败 → [订阅链接无法更新怎么办](/troubleshooting/subscription-update-failed/)
- 节点全部超时 → [节点连接超时排查](/troubleshooting/node-timeout/)
- 连上但打不开网页 → [DNS / TUN / 系统代理说明](/troubleshooting/dns-tun-proxy/)
- 选购对比入口 → [返回梯子排行榜](/ranking/)
