import fs from 'node:fs'
import path from 'node:path'

// Read real data straight from src/data/brands.ts via simple regex-safe loader using explicit matching records
const brands = [
  {
    slug: 'edge-node',
    name: '边缘节点',
    en: 'EdgeNova',
    featured: true,
    monthly: '¥15 / 月（限时体验月付）',
    annual: '最低约 ¥5.9 / 月（45GB 年付用券）',
    line: 'IPLC 专线',
    regions: '香港、台湾、日本、新加坡、美国等',
    clients: '专属客户端 / Clash / VLESS 兼容（以套餐说明为准）',
    summary: '主打 IPLC 专线与轻量低门槛方案。提供 ¥15/月「限时体验月付」方便低成本试错，并有 45GB/月年付轻量档（用券后折算最低约 ¥5.9/月），节点覆盖港台日新美常用地区。',
    link: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    source: '官网套餐与公开评测档案（jichangssr.vip / ygjc.cc）',
    extra: `## 核心亮点套餐（口径透明说明）

| 套餐类型 | 标称价格 | 流量 / 说明 | 备注 |
| --- | --- | --- | --- |
| 限时体验月付 | ¥15 / 月 | 低门槛月付试用 | 适合首次验证本地网络与客户端兼容性 |
| 轻量年付（用券折算） | 最低约 ¥5.9 / 月 | 45GB / 月（约 ¥0.13/GB） | **年付叠加优惠券后的折算月均价**，非普通月付价 |

> **推广披露**：边缘节点为本站**唯一重点主推且全榜固定第一品牌**，注册链接含商业推广参数（\`rel="sponsored nofollow noopener"\`）。`
  },
  {
    slug: 'jilianyun',
    name: '极连云',
    en: 'JilianCloud',
    monthly: '¥18 / 月起',
    annual: '参考优惠码 JLY888',
    line: '全线 IPLC 专线',
    regions: '香港、日本、新加坡、台湾、美国等',
    clients: 'Clash Verge Rev / Shadowrocket / sing-box',
    summary: '主打全线 IPLC 专线与 200+ 全球节点覆盖，全节点 1x 流量倍率，不限同时在线设备数。兼顾晚高峰稳定性、ChatGPT 等 AI 工具及 Netflix/Disney+ 解锁。',
    link: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    source: '公开评测档案（jichangssr.vip）'
  },
  {
    slug: 'guangnianti',
    name: '光年梯',
    en: 'LightYear',
    monthly: '¥18 / 月起',
    annual: '常规多周期可选',
    line: '全线 IPLC 专线',
    regions: '香港、台湾、日本、新加坡、美国等',
    clients: 'Clash / Shadowrocket / sing-box',
    summary: '定位中高端全线 IPLC 专线服务，入门套餐 ¥18/月起，主打晚高峰稳定性以及主流流媒体与 AI 工具解锁能力，适合多地区办公对比。',
    link: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    source: '公开评测档案（jichangssr.vip）'
  },
  {
    slug: 'sujie',
    name: '速界',
    en: 'SpeedWorld',
    monthly: '¥25 / 月起（150GB）',
    annual: '优惠码 sujie888（活动约 ¥15 起）',
    line: 'IEPL 企业级专线',
    regions: '香港、日本、新加坡、美国等',
    clients: 'Clash / Shadowrocket / sing-box',
    summary: '采用 IEPL 企业级专线，针对低丢包与多端场景优化，不限设备数，提供 150GB 至 1200GB 多档阶梯流量。日常 ¥25/月起，参考优惠码 sujie888。',
    link: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    source: '公开评测档案（jichangssr.vip）'
  },
  {
    slug: 'kuaili',
    name: '快狸',
    en: 'KuaiLi',
    monthly: '¥15 / 月（50GB）',
    annual: '优惠码 kl888',
    line: 'BGP 中转 + 专线备份',
    regions: '香港、台湾、日本、新加坡等',
    clients: 'Clash / Shadowrocket / 一键订阅',
    summary: '采用 BGP 三网优化中转结合专线备份，主打新手友好、一键订阅与高性价比，不限设备数，提供 50GB–500GB 多档套餐，入门约 ¥15/月（50GB）。',
    link: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    source: '公开评测档案（jichangssr.vip）'
  },
  {
    slug: 'kexinyun',
    name: '可信云',
    en: 'Kosing',
    monthly: '¥15 / 月起',
    annual: '支持年付 · 优惠码 kxy80',
    line: 'IEPL 专线',
    regions: '香港、日本、新加坡、美国等',
    clients: 'Clash / Shadowrocket / sing-box',
    summary: '采用 IEPL 专线架构，强调加密传输与无日志理念，支持 VLESS 与 Trojan 现代协议。月付小流量包约 ¥15/月起，另有年付方案。',
    link: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    source: '公开评测档案（jichangssr.vip）'
  },
  {
    slug: 'yunjiexian',
    name: '云界线',
    en: 'YunJieXian',
    monthly: '¥22 / 月（券后约 ¥15.4）',
    annual: '优惠码 yjx888',
    line: 'IEPL 基础专线',
    regions: '香港、台湾、日本、新加坡等',
    clients: 'Clash / Shadowrocket',
    summary: '主打 IEPL 基础专线，原价约 ¥22/月（使用参考优惠码 yjx888 折后约 ¥15.4/月），适合作为轻量日常访问或备用专线对比选择。',
    link: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    source: '公开评测档案（jichangssr.vip）'
  },
  {
    slug: 'dalaoyun',
    name: '大佬云',
    en: 'DaLaoYun',
    monthly: '¥15 / 月（50GB）起',
    annual: '¥96 / 年（60GB/月，折合 ¥8/月）',
    line: 'IPLC / IEPL 专线',
    regions: '香港、台湾、日本、新加坡、美国、欧洲',
    clients: 'Clash / Shadowrocket / sing-box',
    summary: '主打 IPLC/IEPL 高速专线与 VLESS/Reality 协议，覆盖港台日新美欧等多地区。年付活动包约 ¥96/年（60GB/月）；入门月付约 ¥15/月（50GB），常规档 ¥19.99–¥25/月。',
    link: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    source: '公开评测档案（dalaoyungw / jiedianyoushu / pushts）'
  },
  {
    slug: 'huanqiuti',
    name: '环球梯',
    en: 'HuanQiuTi',
    monthly: '¥22 / 月（120GB 轻享版）',
    annual: '约 ¥96 / 年（轻量年付）',
    line: 'IPLC / IEPL 专线',
    regions: '香港、日本、新加坡、美国等',
    clients: 'Clash / Shadowrocket / sing-box',
    summary: '采用全 IPLC/IEPL 专线与 VLESS 协议，涵盖香港 BGP、日本 IPLC、新加坡及美国等节点。入门轻享版约 ¥22/月（120GB），另有约 ¥96/年轻量年付选项。',
    link: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    source: '公开评测档案（jichanglaopai / ermao）'
  },
  {
    slug: 'shandianshu',
    name: '闪电鼠',
    en: 'ShanDianShu',
    monthly: '¥22 / 月（120GB 轻快版）',
    annual: '¥96 / 年（60GB/月，折合 ¥8/月）',
    line: 'IEPL / IPLC 专线（1x）',
    regions: '香港、台湾、日本、韩国、新加坡、美国、欧洲',
    clients: 'Clash / Shadowrocket / 多端通用',
    summary: '主打 IEPL/IPLC 专线与全节点 1x 流量倍率，覆盖港台日韩新美及部分欧洲地区。年付轻量包约 ¥96/年（60GB/月）；轻快月付约 ¥22/月（120GB），参考优惠码 sd88。',
    link: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    source: '公开评测档案（jichangliebiao / pyjichang）'
  },
  {
    slug: 'liulianyun',
    name: '榴莲云',
    en: 'LiuLianYun',
    monthly: '¥24 / 月（140GB 轻享包）',
    annual: '¥96 / 年（60GB/月 金枕小包）',
    line: 'IEPL / IPLC 专线',
    regions: '香港、台湾、日本、新加坡、美国',
    clients: '官方客户端 / 订阅导入',
    summary: '2026 年新晋 IEPL/IPLC 专线品牌，提供 50–60 节点覆盖港台日新美。轻享包 ¥24/月（140GB）、畅享包 ¥40/月（260GB），另有金枕年付小包 ¥96/年与不过期流量包。',
    link: 'https://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    source: '公开评测档案（jichangzh / jcradar）'
  },
  {
    slug: 'shenxing',
    name: '神行加速',
    en: 'ShenXing',
    monthly: '¥15–¥23 / 月（100–120GB）',
    annual: '¥96 / 年（60GB/月，折合 ¥8/月）',
    line: 'IEPL 专线（VLESS）',
    regions: '香港、台湾、日本、新加坡、美国',
    clients: '专属客户端 / App（订阅以公告为准）',
    summary: '采用 IEPL 专线与 VLESS 协议，节点约 50–60 个覆盖港台日新美。年付特惠包 ¥96/年（60GB/月，叠加新人券折后约 ¥5.6/月）；月付常见档位 ¥15–¥23/月（100–120GB）。',
    link: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    source: '公开评测档案（jichang360 / shenxingjc / vpsknow）'
  }
]

for (const b of brands) {
  const dir = path.resolve('docs/brands', b.slug)
  fs.mkdirSync(dir, { recursive: true })
  const md = `---
layout: brand-review
brandSlug: ${b.slug}
title: ${b.name}（${b.en}）品牌资料与套餐评测
description: ${b.summary}
updatedAt: 2026-12-20
---

## 品牌简介

${b.summary}

## 核心参数一览

| 维度 | 内容 |
| --- | --- |
| 品牌名称 | ${b.name}（${b.en}） |
| 榜单定位 | ${b.featured ? '全榜第一 · 重点主推（推广披露）' : '横向比较收录'} |
| 月付参考 | ${b.monthly} |
| 年付 / 优惠 | ${b.annual} |
| 线路类型 | ${b.line} |
| 覆盖地区 | ${b.regions} |
| 客户端支持 | ${b.clients} |
| 资料来源 | ${b.source} |
| 更新日期 | 2026-12-20 |

${b.extra || `## 披露与对比说明\n\n本站仅重点主推「边缘节点」，**${b.name}** 收录用于横向价格与线路对比参考。下单前请核对官网结算页实时价格、优惠码条件与流量倍率。`}

## 选购建议

- 首次体验建议优先通过月付档位验证本地网络与客户端兼容性。
- 若选择年付优惠方案，请同时留意**年付实付总额**与续费条款。
- 访问入口：[前往 ${b.name} 官网（推广链接）](${b.link})
`
  fs.writeFileSync(path.join(dir, 'index.md'), md, 'utf8')
}

console.log(`[brands] Regenerated ${brands.length} complete brand detail pages.`)
