export interface ClientItem {
  slug: string
  name: string
  kind: 'client' | 'core'
  kindLabel: string
  logo: string | null
  monogram: string
  logoSource: string
  officialSite: string
  github: string
  releases: string
  platforms: string[]
  coreEngine: string
  summary: string
  highlights: string[]
  verifiedAt: string
}

export const CLIENTS_DATA: ClientItem[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/clash-verge-rev.png',
    monogram: 'CV',
    logoSource: 'GitHub clash-verge-rev/clash-verge-rev',
    officialSite: 'https://github.com/clash-verge-rev/clash-verge-rev',
    github: 'https://github.com/clash-verge-rev/clash-verge-rev',
    releases: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    platforms: ['Windows', 'macOS', 'Linux'],
    coreEngine: 'Mihomo (Clash Meta)',
    summary: '基于 Tauri 的跨平台桌面代理客户端，内置 Mihomo 内核，支持规则分流、TUN 模式与多订阅配置管理。',
    highlights: ['原生支持 Mihomo 新协议', '订阅更新与规则覆写灵活', '界面清爽，桌面端占用较低'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/shadowrocket.jpg',
    monogram: 'SR',
    logoSource: 'AppIcon 参考来源（jctj.cc/images/clients/shadowrocket.jpg）',
    officialSite: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    github: '闭源商业应用（无公开 GitHub 仓库）',
    releases: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    coreEngine: '内置私有核心',
    summary: 'iOS 生态最常用的付费规则代理客户端（俗称小火箭），支持主流现代协议、订阅导入与本地分流规则。',
    highlights: ['需使用非国区 Apple ID 购买下载', '支持扫码与链接一键导入订阅', '规则与分流模块生态成熟'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'stash',
    name: 'Stash',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/stash.png',
    monogram: 'ST',
    logoSource: '官方网站 Favicon（stash.ws）',
    officialSite: 'https://stash.ws/',
    github: '闭源商业应用（无公开 GitHub 仓库）',
    releases: 'https://apps.apple.com/app/stash/id1596063349',
    platforms: ['iOS', 'iPadOS', 'macOS', 'tvOS'],
    coreEngine: '兼容 Clash 规则生态',
    summary: '面向 Apple 全生态的规则网络工具，原生兼容 Clash YAML 配置格式，适合桌面与移动端统一规则的用户。',
    highlights: ['Apple 全平台一致体验', '原生兼容 Clash 配置与覆写', '支持脚本、规则集与仪表盘'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/v2rayn.png',
    monogram: 'VN',
    logoSource: '官方图标参考来源（jctj.cc/images/clients/v2rayn.png）',
    officialSite: 'https://github.com/2dust/v2rayN',
    github: 'https://github.com/2dust/v2rayN',
    releases: 'https://github.com/2dust/v2rayN/releases',
    platforms: ['Windows', 'Linux', 'macOS'],
    coreEngine: 'Xray-core / sing-box / Mihomo 等多核心',
    summary: 'Windows 平台历史最悠久、生态最丰富的开源代理 GUI 客户端之一，支持多核心切换与批量测速。',
    highlights: ['支持多核心按需切换', '适合熟悉节点参数与路由规则的用户', '持续维护更新，社区资料丰富'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'v2rayng',
    name: 'v2rayNG',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/v2rayng.png',
    monogram: 'VG',
    logoSource: 'GitHub 2dust/v2rayNG',
    officialSite: 'https://github.com/2dust/v2rayNG',
    github: 'https://github.com/2dust/v2rayNG',
    releases: 'https://github.com/2dust/v2rayNG/releases',
    platforms: ['Android'],
    coreEngine: 'Xray-core / v2fly',
    summary: 'Android 端广泛使用的轻量开源客户端，与 v2rayN 同属 2dust 生态，支持 VLESS/VMess/Trojan/Shadowsocks 等协议。',
    highlights: ['安装包轻巧，兼容性强', '支持按 App 分应用代理', '适合安卓手机与电视盒子'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/hiddify.svg',
    monogram: 'HD',
    logoSource: 'GitHub hiddify/hiddify-app',
    officialSite: 'https://hiddify.com/',
    github: 'https://github.com/hiddify/hiddify-app',
    releases: 'https://github.com/hiddify/hiddify-app/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    coreEngine: 'sing-box',
    summary: '基于 sing-box 的开源全平台客户端，界面简洁现代化，适合新手跨多设备统一使用体验。',
    highlights: ['开源免费无广告', '原生适配多平台', '内置自动选路与简约开关界面'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/flclash.png',
    monogram: 'FC',
    logoSource: 'GitHub chen08209/FlClash',
    officialSite: 'https://github.com/chen08209/FlClash',
    github: 'https://github.com/chen08209/FlClash',
    releases: 'https://github.com/chen08209/FlClash/releases',
    platforms: ['Android', 'Windows', 'macOS', 'Linux'],
    coreEngine: 'Mihomo (Clash Meta)',
    summary: '基于 Flutter 与 Mihomo 核心打造的多端开源客户端，在 Android 与桌面端均保持流畅的 Material 界面。',
    highlights: ['多平台数据与规则体验统一', '支持 WebDAV 备份同步', '社区迭代活跃'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'nekobox',
    name: 'NekoBox',
    kind: 'client',
    kindLabel: 'GUI 客户端',
    logo: '/assets/clients/nekobox.png',
    monogram: 'NB',
    logoSource: 'GitHub MatsuriDayo/NekoBoxForAndroid',
    officialSite: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    github: 'https://github.com/MatsuriDayo/NekoBoxForAndroid',
    releases: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases',
    platforms: ['Android'],
    coreEngine: 'sing-box',
    summary: '面向进阶 Android 用户的开源工具箱，支持多种现代协议、细粒度路由与插件化扩展。',
    highlights: ['基于 sing-box 协议覆盖广', '支持分应用代理与自定义 DNS', '适合喜欢折腾规则的用户'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'mihomo',
    name: 'Mihomo',
    kind: 'core',
    kindLabel: '代理内核（非独立 GUI）',
    logo: '/assets/clients/mihomo.png',
    monogram: 'MH',
    logoSource: 'GitHub MetaCubeX/mihomo',
    officialSite: 'https://wiki.metacubex.one/',
    github: 'https://github.com/MetaCubeX/mihomo',
    releases: 'https://github.com/MetaCubeX/mihomo/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'OpenWrt'],
    coreEngine: 'MetaCubeX 核心本体',
    summary: '注意：Mihomo 是代理内核（原 Clash Meta），并非开箱即用的图形客户端，常被 Clash Verge Rev、FlClash 等客户端内置调用。',
    highlights: ['支持 VLESS/Hysteria 2/TUIC 等新协议', '强大的规则引擎与 Fake-IP DNS', '软路由与服务端部署常用'],
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    kind: 'core',
    kindLabel: '代理内核（非独立 GUI）',
    logo: '/assets/clients/sing-box.png',
    monogram: 'SB',
    logoSource: '官方图标参考来源（jctj.cc/images/clients/sfa.png）',
    officialSite: 'https://sing-box.sagernet.org/',
    github: 'https://github.com/SagerNet/sing-box',
    releases: 'https://github.com/SagerNet/sing-box/releases',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    coreEngine: '通用代理平台核心本体',
    summary: '注意：sing-box 是跨平台通用代理内核，通常通过 JSON 配置运行或被 Hiddify、NekoBox 等图形客户端集成调用。',
    highlights: ['性能与协议支持极广', '配置严格规范，适合工程化部署', '路由与 DNS 模块化设计'],
    verifiedAt: '2026-12-20'
  }
]
