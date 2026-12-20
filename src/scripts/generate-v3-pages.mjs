import fs from 'node:fs'
import path from 'node:path'

function ensureMd(relPath, content) {
  const full = path.resolve('docs', relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content.trim() + '\n', 'utf8')
}

// 10 Clients & Cores
const clients = [
  ['clash-verge-rev', 'Clash Verge Rev', 'GUI 客户端', 'Mihomo', 'Windows / macOS / Linux', 'https://github.com/clash-verge-rev/clash-verge-rev/releases'],
  ['shadowrocket', 'Shadowrocket', 'GUI 客户端', '内置私有核心', 'iOS / iPadOS / macOS', 'https://apps.apple.com/us/app/shadowrocket/id932747118'],
  ['stash', 'Stash', 'GUI 客户端', '兼容 Clash 规则', 'iOS / iPadOS / macOS / tvOS', 'https://stash.ws/'],
  ['v2rayn', 'v2rayN', 'GUI 客户端', 'Xray / sing-box / Mihomo', 'Windows / Linux / macOS', 'https://github.com/2dust/v2rayN/releases'],
  ['v2rayng', 'v2rayNG', 'GUI 客户端', 'Xray / v2fly', 'Android', 'https://github.com/2dust/v2rayNG/releases'],
  ['hiddify', 'Hiddify', 'GUI 客户端', 'sing-box', 'Windows / macOS / Linux / Android / iOS', 'https://github.com/hiddify/hiddify-app/releases'],
  ['flclash', 'FlClash', 'GUI 客户端', 'Mihomo', 'Android / Windows / macOS / Linux', 'https://github.com/chen08209/FlClash/releases'],
  ['nekobox', 'NekoBox', 'GUI 客户端', 'sing-box', 'Android', 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases'],
  ['mihomo', 'Mihomo', '代理内核（非 GUI）', 'MetaCubeX 核心本体', 'Windows / macOS / Linux / OpenWrt', 'https://github.com/MetaCubeX/mihomo/releases'],
  ['sing-box', 'sing-box', '代理内核（非 GUI）', 'sing-box 核心本体', 'Windows / macOS / Linux / Android / iOS', 'https://github.com/SagerNet/sing-box/releases']
]

for (const [slug, name, kind, core, platforms, rel] of clients) {
  ensureMd(`clients/${slug}/index.md`, `---
layout: client-guide
clientSlug: ${slug}
title: ${name} 使用教程与官方资料（${kind}）
description: ${name} 支持系统（${platforms}）、底层核心（${core}）、官方获取入口、订阅导入流程与常见问题排查。
updatedAt: 2026-12-20
---

## 开篇结论

**${name}** 属于 **${kind}**，底层运行或兼容 **${core}**，主要适配 **${platforms}**。${kind.includes('内核') ? '请务必注意：它是底层代理内核而非图形客户端，一般需要搭配 GUI 客户端或通过配置文件启动。' : '建议始终通过官方商店或 GitHub Release 页面获取安装包，避免第三方篡改版本。'}

## 基础档案

| 字段 | 详情 |
| --- | --- |
| 名称 | ${name} |
| 类型 | ${kind} |
| 内核 / 协议栈 | ${core} |
| 支持平台 | ${platforms} |
| 官方获取入口 | [点击前往官方页面](${rel}) |

## 订阅导入与基础配置步骤

1. 在你所选服务商后台复制对应格式的订阅链接（**边缘节点** 等部分套餐若提供专属客户端，请优先核对后台说明）。
2. 打开 **${name}**，进入配置/订阅管理页粘贴链接并更新。
3. 开启**规则模式**并选择离你较近、延迟稳定的常用节点。
4. 如桌面端终端或部分软件未走代理，可按需测试 **TUN 模式**。

## 常见故障快速跳转

- 订阅拉取失败 → [订阅链接无法更新怎么办](/troubleshooting/subscription-update-failed/)
- 节点全部超时 → [节点连接超时排查](/troubleshooting/node-timeout/)
- 连上但打不开网页 → [DNS / TUN / 系统代理说明](/troubleshooting/dns-tun-proxy/)
- 选购对比入口 → [返回梯子排行榜](/ranking/)
`)
}

// 8 AI Tools
const ais = [
  ['chatgpt', 'ChatGPT', 'OpenAI', 'https://chatgpt.com/', '对话问答、代码辅助与多模态分析', '固定常用支持地区，避免频繁跨国家切换触发人机校验。'],
  ['gemini', 'Gemini', 'Google', 'https://gemini.google.com/', '长文本理解与 Google 生态协作', '确认 Google 账号地区与当前连接出口一致，避免频繁跳区。'],
  ['claude', 'Claude', 'Anthropic', 'https://claude.ai/', '长文写作、工程重构与深度分析', '建议使用稳定高质量地区节点，避免高共享低质出口。'],
  ['deepseek', 'DeepSeek', 'DeepSeek', 'https://chat.deepseek.com/', '中文推理、编程辅助与开源生态', '官方入口直连即可访问；开启代理时建议将国内域名加入直连规则。'],
  ['perplexity', 'Perplexity', 'Perplexity AI', 'https://www.perplexity.ai/', '实时联网检索与来源引证研究', '加载缓慢时优先排查浏览器 DNS 缓存与分流规则。'],
  ['grok', 'Grok', 'xAI', 'https://grok.com/', '实时资讯追踪与对话问答', '建议归入 AI 规则分组，保持出口地区相对固定。'],
  ['copilot', 'GitHub Copilot', 'GitHub / Microsoft', 'https://github.com/features/copilot', 'IDE 代码补全与 CLI 开发辅助', '若 VS Code 或终端无法联网，检查系统代理或启用客户端 TUN 模式。'],
  ['google-ai-studio', 'Google AI Studio', 'Google', 'https://aistudio.google.com/', '模型调试、Prompt 实验与 API 管理', 'SDK / CLI 请求需配置终端代理环境变量，仅开浏览器插件可能无效。']
]

for (const [slug, name, vendor, url, scene, tip] of ais) {
  ensureMd(`ai/${slug}/index.md`, `---
layout: ai-tool
aiSlug: ${slug}
title: ${name}（${vendor}）使用与网络连接指南
description: ${name} 官方入口、适用场景（${scene}）、常见网络连接注意事项与客户端分流配置建议。
updatedAt: 2026-12-20
---

## 核心定位与适用场景

**${name}** 由 **${vendor}** 推出，核心适用场景包括：**${scene}**。

- 官方入口：[${name} 官方网站](${url})

## 网络连接与稳定使用要点

> ${tip}

### 推荐排查顺序

1. 先检查代理客户端是否处于**规则模式**且节点可用。
2. 若网页正常但桌面客户端/终端失败，尝试开启 [TUN 模式](/troubleshooting/dns-tun-proxy/)。
3. 出现反复验证或区域提示时，固定使用 1–2 个支持该服务的常用地区，不要短时间内频繁切换节点。
4. 遇到超时或无法加载，按 [节点连接超时排查](/troubleshooting/node-timeout/) 逐项核对。

## 延伸阅读

- [AI 专题梯子推荐榜](/ranking/ai/)
- [客户端使用百科](/clients/)
- [边缘节点 #1 品牌详情](/brands/edge-node/)
`)
}

// Tech Hub + 6 Tech Articles
ensureMd('tech/index.md', `---
layout: technical-article
title: 线路技术百科｜IEPL、IPLC、BGP 与节点原理
description: 系统讲解 IEPL/IPLC/BGP 架构差异、直连/中转/专线区别、节点地区选择、延迟抖动丢包与隐私安全知识。
updatedAt: 2026-12-20
---

## 线路技术专栏目录

| 专题 | 解决的核心问题 | 入口 |
| --- | --- | --- |
| IEPL / IPLC / BGP 解析 | 三类主流架构到底有什么区别 | [阅读解析](/tech/iepl-iplc-bgp/) |
| 直连 / 中转 / 专线对比 | 不同预算为什么体验差距大 | [阅读对比](/tech/direct-relay-dedicated/) |
| 节点地区怎么选 | 港/台/日/新/美各自适合什么场景 | [阅读指南](/tech/region-selection/) |
| 延迟、抖动与丢包 | 为什么 ping 低依然可能卡顿 | [阅读科普](/tech/latency-jitter-loss/) |
| 晚高峰变慢原因 | 20:00–23:00 拥塞的底层原因 | [阅读分析](/tech/peak-hour-slowdown/) |
| 安全与隐私须知 | 购买与使用前必须知道的边界 | [阅读须知](/tech/security-privacy/) |

> 延伸：[返回梯子排行榜](/ranking/) · [问题排查中心](/troubleshooting/)
`)

const techPages = [
  ['iepl-iplc-bgp', 'IEPL、IPLC、BGP 三种线路完整解析', '对比 IPLC 点对点专线、IEPL 以太网专线与 BGP 多线中转在架构、抗干扰和成本上的核心差异。', `
## 核心结论

- **IPLC / IEPL**：跨境段走私有内网或以太网专线，受公网出口波动影响相对较小，常见于主力套餐。
- **BGP 中转**：通过国内多线入口接入优化转发，成本通常更低，常见于入门与混合套餐。

## 三种线路横向比较

| 维度 | IPLC | IEPL | BGP 中转 |
| --- | --- | --- | --- |
| 传输特点 | 国际私有租用线路 | 国际以太网专线 | 多线接入中转 |
| 成本层级 | 较高 | 中高 | 中低 |
| 常见定位 | 稳定主力 / 低门槛小包（如边缘节点） | 企业级/多端主力 | 性价比入门与备份 |

## 延伸阅读

- [直连、中转、专线有什么区别](/tech/direct-relay-dedicated/)
- [稳定梯子推荐榜](/ranking/stability/)
`],
  ['direct-relay-dedicated', '直连、中转、专线有什么区别', '用通俗结构图与对比表讲清直连、公网中转与物理专线的真实差异。', `
## 链路结构对比

- **直连**：你的设备 → 公网出口 → 海外节点（成本最低，高峰最易波动）。
- **中转**：你的设备 → 国内中转入口 → 海外节点（优化入口衔接，改善跨运营商路由）。
- **专线**：你的设备 → 国内入口 → 私有专线 → 海外出口（尽量绕开公网拥堵段，稳定性更有保障）。

## 怎么选最划算？

预算敏感但想体验专线：可以先试试 **边缘节点（#1）** 的 **¥15/月 限时体验月付** 或 **45GB 年付用券折算约 ¥5.9/月**；需要大流量再横向对比极连云、光年梯与速界。
`],
  ['region-selection', '梯子节点地区和线路如何选择', '按日常浏览、影音、AI 工具与开发下载场景，说明香港、台湾、日本、新加坡、美国节点怎么选。', `
## 常见地区选型对照

| 地区 | 物理距离与一般特征 | 适合场景 |
| --- | --- | --- |
| 香港 / 台湾 | 物理距离近 | 日常网页浏览、即时通讯 |
| 日本 / 新加坡 | 亚太主力枢纽 | 跨境办公、综合均衡与常见 AI 地区 |
| 美国 / 欧洲 | 距离较远 | 特定区域服务、海外内容访问 |

## 实用原则

不要只看测速软件里的单次数字，**固定 1–2 个在你常用软件上表现稳定的地区**，远比频繁切换 20 个国家更省心。
`],
  ['latency-jitter-loss', '延迟、抖动、丢包分别是什么意思', '解释影响网络体感的三个基础指标，说明为什么低延迟不等于不卡顿。', `
## 三个指标一句话懂

- **延迟（Latency）**：数据包往返一次要多久（ms），主要影响点击响应快慢。
- **抖动（Jitter）**：延迟上下波动有多剧烈，抖动大会让语音/实时交互忽快忽慢。
- **丢包（Packet Loss）**：多少数据包半路丢了，哪怕延迟只有 40ms，只要丢包高，网页和视频都会频繁转圈。

## 延伸阅读

- [晚高峰梯子变慢的原因](/tech/peak-hour-slowdown/)
- [节点连接超时排查](/troubleshooting/node-timeout/)
`],
  ['peak-hour-slowdown', '晚高峰梯子变慢的原因与应对办法', '解析 20:00–23:00 晚高峰变慢的常见成因，以及切换入口、协议与节点时的实用排查步骤。', `
## 为什么总在晚上 8 点到 11 点变慢？

1. **本地家庭宽带出口拥堵**：同一小区或片区用户集中上网。
2. **跨境公网链路拥塞**：直连与部分普通中转线路在此期间负载最高。
3. **热门节点同时在线过多**：单一低倍率热门节点被扎堆占用。

## 应对清单

- 先尝试同地区冷门编号节点，不要扎堆排在第一个节点。
- 避开高共享高峰期进行大文件下载或系统更新。
- 对比包含专线备份或双入口冗余的方案（参考 [稳定性架构榜](/ranking/stability/)）。
`],
  ['security-privacy', '购买梯子前必须了解的安全与隐私知识', '从官方客户端来源、账号隔离、支付风控与敏感操作边界出发，给出务实的安全使用准则。', `
## 四条必须牢记的安全底线

1. **只从官方渠道下载客户端**：优先 GitHub Release 或正规应用商店，拒绝群聊不明安装包。
2. **避免在非必要场景登录高敏财务账户**：做好客户端规则分流，国内银行与支付应用尽量直连。
3. **控制单次预付周期**：优先用月付试错，理性看待超低价多年付宣传。
4. **注意识别仿冒官网**：保存官方收藏夹与核对域名拼写，避免误入钓鱼页。
`]
]

for (const [slug, title, desc, body] of techPages) {
  ensureMd(`tech/${slug}/index.md`, `---
layout: technical-article
title: ${title}
description: ${desc}
updatedAt: 2026-12-20
---
${body}
`)
}

// Troubleshooting Hub + 4 Playbooks
ensureMd('troubleshooting/index.md', `---
layout: troubleshooting
title: 问题排查中心｜订阅、超时、断网与 DNS 故障手册
description: 按现象分类的梯子连接排障手册：订阅无法更新、节点连接超时、连上打不开网页与 DNS/TUN 模式详解。
updatedAt: 2026-12-20
---

## 按故障现象快速定位

| 你的现象 | 对应排查手册 |
| --- | --- |
| 订阅链接报错 / 节点列表为空 | [订阅链接无法更新怎么办](/troubleshooting/subscription-update-failed/) |
| 测速全红 / Timeout | [节点连接超时排查](/troubleshooting/node-timeout/) |
| 显示已连接，但浏览器打不开网页 | [连接成功却无法访问网页](/troubleshooting/connected-no-internet/) |
| 浏览器行，但终端/IDE/游戏不行 | [DNS、TUN 与系统代理区别](/troubleshooting/dns-tun-proxy/) |

> 延伸：[客户端百科](/clients/) · [线路技术百科](/tech/)
`)

const tsPages = [
  ['subscription-update-failed', '梯子订阅链接无法更新怎么办', '按网络环境、URL 有效性、客户端格式与系统时间四步排查订阅更新失败。', `
## 四步快速排查

1. **检查链接是否完整**：重新从官网后台复制订阅地址，留意首尾是否误带空格或换行。
2. **检查格式是否匹配**：Clash/Mihomo 客户端需要 YAML 格式，sing-box/v2rayNG 需对应支持格式；若为专属客户端套餐，按后台引导使用。
3. **切换本地网络重试**：临时从 Wi-Fi 切换到手机热点，排除当前网络 DNS 干扰。
4. **检查套餐是否过期或流量耗尽**：登录后台确认有效期与剩余流量。
`],
  ['node-timeout', '节点连接超时的完整排查方法', '系统排查系统时间偏差、防火墙拦截、过期订阅与运营商干扰导致的 Timeout。', `
## 排查顺序清单

1. **校对系统时间**：时间偏差超过 60–90 秒会导致多种协议握手直接失败，开启“自动设置时间”。
2. **更新订阅列表**：节点域名或入口 IP 可能已变更，先执行一次订阅更新。
3. **排查冲突软件**：确认没有同时开启两个代理客户端或安全软件拦截本地端口。
4. **尝试更换同地区其他节点**：排除单个节点临时维护。
`],
  ['connected-no-internet', '梯子连接成功却无法访问网页怎么办', '排查系统代理未接管、残留代理设置、DNS 解析异常与规则配置错误。', `
## 常见原因与修复

- **未开启系统代理开关**：部分客户端连接节点后，还需单独勾选「系统代理」或「TUN 模式」。
- **浏览器安装了冲突插件**：停用其他旧代理扩展，避免双重代理冲突。
- **DNS 解析卡死**：尝试重启客户端或清空本地 DNS 缓存，再重新开关代理。
- **全球模式误拦截内网/国内站**：切回**规则模式**后复测。
`],
  ['dns-tun-proxy', 'DNS、TUN、系统代理和规则模式解析', '用直白对比解释四种常见开关分别接管哪些流量，何时该开 TUN 模式。', `
## 四大核心概念对照

| 概念 | 作用 | 什么时候用 |
| --- | --- | --- |
| **系统代理** | 告知浏览器等支持的应用走本地 HTTP/SOCKS 端口 | 日常网页浏览，最省资源 |
| **TUN 模式** | 创建虚拟网卡接管几乎所有系统流量 | 终端 CLI、IDE 插件、部分不走系统代理的桌面软件 |
| **规则模式** | 国内直连、海外走节点 | 日常推荐长期开启 |
| **DNS（Fake-IP 等）** | 决定域名在哪里解析、防止解析污染 | 遇到打不开网页或分流不准时重点检查 |
`]
]

for (const [slug, title, desc, body] of tsPages) {
  ensureMd(`troubleshooting/${slug}/index.md`, `---
layout: troubleshooting
title: ${title}
description: ${desc}
updatedAt: 2026-12-20
---
${body}
`)
}

// Changelog & Comparison Guides
ensureMd('changelog/index.md', `---
layout: annual-report
yearLabel: 'V3.0'
isPrediction: false
title: 梯子榜 PRO 更新记录与榜单变更日志
description: 记录 V1.0 建站、V2.0 浅色系与 12 家品牌导入、V3.0 客户端/AI/技术百科升级全过程。
updatedAt: 2026-12-20
---

## V3.0（2026-12-20）
- 新增 **客户端中心**（10 个客户端/内核独立页面 + 官方 Icon 本地化 + \`src/data/clients.ts\`）
- 新增 **AI 工具中心**（8 个 AI 工具独立页面 + 官方 SVG Icon + \`src/data/ai-tools.ts\`）
- 新增 **线路技术百科**（\`/tech/\` + 6 篇独立技术解析）
- 新增 **问题排查中心**（\`/troubleshooting/\` + 4 篇独立排障手册）
- 新增 **专项选购指南**（多设备、年付核验、不限时流量、售后核验）
- 新增 **IndexNow Key 文件**（静态预置，未经授权不主动推送）

## V2.0（2026-12-20）
- 全站统一为暖白浅色系 Rankboard Editorial（\`#F7F6F2\` / \`#ECEAE4\` / \`#D5A75D\`）
- 导入全部 12 家机场真实 \`.webp\` Logo 与公开简介
- 边缘节点全榜固定第一置顶，明确区分 \`¥15/月 限时体验月付\` 与 \`最低 ¥5.9/月 45GB 年付用券折算\`
- 升级 11 个排行榜页面为多模式差异化布局

## V1.0（2026-12-20）
- 建立独立品牌 DNA、VitePress + Vue 3 + TypeScript 架构、Sitemap/RSS 与 Apache 部署配置
`)

const extraGuides = [
  ['guides/multi-device/index.md', '多设备使用梯子如何选择', '对比不限设备数与限制并发设备数的套餐，帮助手机/电脑/平板多端用户选型。', `
## 先核对「同时在线设备数」

不少入门低价套餐会对同时在线设备数做区分（如 3 台 / 5 台），而 **极连云、光年梯、速界、快狸** 等在公开资料中标注不限同时在线设备数。如果你有手机、电脑、平板多台终端同时在线，优先核对这一条。
`],
  ['guides/annual-checklist/index.md', '梯子年付套餐购买前核验清单', '下单年付套餐前必查的 5 项条款：实付总额、优惠券、重置周期、客户端与售后说明。', `
## 五项必查清单

1. **年付实付总额**：如某方案标榜约 ¥5.9/月（如 **边缘节点 45GB 年付用券折算**），确认结算页一次应付总额。
2. **优惠券条件**：是否为首单专享，次年续费是否恢复原价。
3. **流量重置周期**：每月重置还是全年总额。
4. **客户端支持**：是否兼容你常用设备与软件。
5. **先试后买**：建议先用 ¥15 月付体验一周晚高峰后再转年付。
`],
  ['guides/unlimited-traffic-plans/index.md', '梯子不限时流量套餐比较', '适合极低频备用用户的“一次性不限时流量包”优缺点与适用场景分析。', `
## 谁适合买不限时流量包？

如果你几个月才打开一次查阅资料，按月付费容易浪费。公开资料显示如 **边缘节点、极连云、大佬云、榴莲云** 等品牌均有提供一次性不过期流量包（具体价格与流量档位以官网实时显示为准）。

## 注意事项

不限时包虽然没有月底清零压力，但**依然受服务商长期运营周期影响**，不建议一次性囤积过大金额。
`],
  ['guides/refund-policy-check/index.md', '梯子品牌售后与退款政策如何核验', '理性认识虚拟订阅服务的售后边界，教你如何通过小额试用降低风险。', `
## 理性预期与防坑方法

绝大多数网络代理订阅属于即时开通的虚拟服务，**通常不支持无理由全额退款**。因此最靠谱的“售后保障”不是指望事后维权，而是：

- 首次购买只选**最小周期（如 ¥15 月付体验）**。
- 购买前先确认是否有明确的工单、公告或帮助文档入口。
- 保留订单记录与订阅说明页面截图。
`]
]

for (const [rel, title, desc, body] of extraGuides) {
  ensureMd(rel, `---
layout: buying-guide
title: ${title}
description: ${desc}
updatedAt: 2026-12-20
---
${body}

## 相关入口

- [梯子排行榜总览](/ranking/)
- [套餐价格榜](/plans/)
- [边缘节点 #1 详情](/brands/edge-node/)
`)
}

// Update /clients/ and /ai/ hubs to link all new pages
ensureMd('clients/index.md', `---
layout: technical-article
title: 客户端与代理内核官方资料中心
description: 正确区分 GUI 图形客户端与底层代理内核，汇总 10 大主流客户端/核心的官方入口、支持平台与使用教程。
updatedAt: 2026-12-20
---

## GUI 图形客户端（开箱即用）

| 客户端 | 支持平台 | 底层核心 | 教程入口 |
| --- | --- | --- | --- |
| Clash Verge Rev | Windows / macOS / Linux | Mihomo | [查看教程](/clients/clash-verge-rev/) |
| Shadowrocket | iOS / iPadOS / macOS | 私有核心 | [查看教程](/clients/shadowrocket/) |
| Stash | iOS / iPadOS / macOS / tvOS | 兼容 Clash | [查看教程](/clients/stash/) |
| v2rayN | Windows / Linux / macOS | 多核心 | [查看教程](/clients/v2rayn/) |
| v2rayNG | Android | Xray / v2fly | [查看教程](/clients/v2rayng/) |
| Hiddify | 全平台 | sing-box | [查看教程](/clients/hiddify/) |
| FlClash | Android / 桌面端 | Mihomo | [查看教程](/clients/flclash/) |
| NekoBox | Android | sing-box | [查看教程](/clients/nekobox/) |

## 代理内核（非独立 GUI）

| 内核 | 常见集成客户端 | 详情入口 |
| --- | --- | --- |
| Mihomo | Clash Verge Rev / FlClash | [查看资料](/clients/mihomo/) |
| sing-box | Hiddify / NekoBox | [查看资料](/clients/sing-box/) |

> 延伸：[问题排查中心](/troubleshooting/) · [AI 工具中心](/ai/) · [梯子排行榜](/ranking/)
`)

ensureMd('ai/index.md', `---
layout: buying-guide
title: AI 官方工具中心与网络连接指南
description: 汇总 ChatGPT、Gemini、Claude、DeepSeek、Perplexity、Grok、Copilot 与 Google AI Studio 官方入口、适用场景与网络配置建议。
updatedAt: 2026-12-20
---

## 8 大常用 AI 工具官方索引

| AI 工具 | 所属机构 | 核心场景 | 专题指南 |
| --- | --- | --- | --- |
| ChatGPT | OpenAI | 通用问答 / 代码 / 多模态 | [查看指南](/ai/chatgpt/) |
| Gemini | Google | 长文本 / Google 生态 | [查看指南](/ai/gemini/) |
| Claude | Anthropic | 软件工程 / 长文写作 | [查看指南](/ai/claude/) |
| DeepSeek | DeepSeek | 中文推理 / 开源模型 | [查看指南](/ai/deepseek/) |
| Perplexity | Perplexity AI | 实时联网检索与引证 | [查看指南](/ai/perplexity/) |
| Grok | xAI | 实时资讯追踪 | [查看指南](/ai/grok/) |
| GitHub Copilot | GitHub / Microsoft | IDE 与 CLI 编程辅助 | [查看指南](/ai/copilot/) |
| Google AI Studio | Google | 模型调试与 API 管理 | [查看指南](/ai/google-ai-studio/) |

> 延伸：[AI 专题梯子榜](/ranking/ai/) · [客户端中心](/clients/) · [DNS/TUN/系统代理](/troubleshooting/dns-tun-proxy/)
`)

console.log('[v3] Generated all V3 client, AI, tech, troubleshooting, changelog, and guide pages.')
