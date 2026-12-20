---
layout: ai-tool
aiSlug: google-ai-studio
title: Google AI Studio（Google）使用与网络连接指南
description: Google AI Studio 官方入口、适用场景（模型调试、Prompt 实验与 API 管理）、常见网络连接注意事项与客户端分流配置建议。
updatedAt: 2026-12-20
---

## 核心定位与适用场景

**Google AI Studio** 由 **Google** 推出，核心适用场景包括：**模型调试、Prompt 实验与 API 管理**。

- 官方入口：[Google AI Studio 官方网站](https://aistudio.google.com/)

## 网络连接与稳定使用要点

> SDK / CLI 请求需配置终端代理环境变量，仅开浏览器插件可能无效。

### 推荐排查顺序

1. 先检查代理客户端是否处于**规则模式**且节点可用。
2. 若网页正常但桌面客户端/终端失败，尝试开启 [TUN 模式](/troubleshooting/dns-tun-proxy/)。
3. 出现反复验证或区域提示时，固定使用 1–2 个支持该服务的常用地区，不要短时间内频繁切换节点。
4. 遇到超时或无法加载，按 [节点连接超时排查](/troubleshooting/node-timeout/) 逐项核对。

## 延伸阅读

- [AI 专题梯子推荐榜](/ranking/ai/)
- [客户端使用百科](/clients/)
- [边缘节点 #1 品牌详情](/brands/edge-node/)
