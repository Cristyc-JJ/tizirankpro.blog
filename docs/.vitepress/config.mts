import { defineConfig } from 'vitepress'
import { fileURLToPath, URL } from 'node:url'

const SITE_URL = 'https://tizirankpro.blog'
const SITE_NAME = '梯子榜 PRO'

/**
 * Algolia DocSearch 未完成账号授权时自动使用 VitePress 内置本地搜索降级方案。
 * 如需启用 Algolia，在构建环境注入：
 *   ALGOLIA_APP_ID / ALGOLIA_API_KEY / ALGOLIA_INDEX_NAME
 */
const hasAlgolia = Boolean(
  process.env.ALGOLIA_APP_ID &&
  process.env.ALGOLIA_API_KEY &&
  process.env.ALGOLIA_INDEX_NAME
)

const searchConfig = hasAlgolia
  ? {
      provider: 'algolia' as const,
      options: {
        appId: process.env.ALGOLIA_APP_ID!,
        apiKey: process.env.ALGOLIA_API_KEY!,
        indexName: process.env.ALGOLIA_INDEX_NAME!,
        placeholder: '搜索榜单、品牌、套餐或技术概念…'
      }
    }
  : {
      provider: 'local' as const,
      options: {
        translations: {
          button: { buttonText: '搜索榜单与资料', buttonAriaLabel: '搜索榜单与资料' },
          modal: {
            noResultsText: '未找到匹配内容',
            resetButtonTitle: '清空关键词',
            displayDetails: '显示详情',
            footer: { selectText: '打开', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }

export default defineConfig({
  lang: 'zh-CN',
  title: `${SITE_NAME}｜2026–2027 梯子推荐排行榜`,
  titleTemplate: `:title｜${SITE_NAME}`,
  description: '每一份排名，都有选择依据。中文梯子排行榜、2026 年度榜单、2027 选购前瞻、品牌对比、套餐价格榜与公开评价标准平台。',
  cleanUrls: true,
  lastUpdated: true,
  sitemap: {
    hostname: SITE_URL,
    transformItems: (items) => items.map((item) => ({ ...item, changefreq: 'weekly', priority: item.url === '' ? 1.0 : 0.8 }))
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#252A35' }],
    ['meta', { name: 'robots', content: 'index,follow' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_NAME} RSS`, href: `${SITE_URL}/feed.xml` }]
  ],
  transformHead({ pageData }) {
    const cleanPath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonical = `${SITE_URL}/${cleanPath}`.replace(/([^:])\/\/+/g, '$1/')
    const title = pageData.frontmatter.title || pageData.title || SITE_NAME
    const description =
      pageData.frontmatter.description ||
      pageData.description ||
      '每一份排名，都有选择依据。中文梯子排行榜、年度品牌评选与选购指南平台。'
    const head: Array<[string, Record<string, string>]> = [
      ['link', { rel: 'canonical', href: canonical }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: canonical }]
    ]

    const crumbs = [
      { '@type': 'ListItem', position: 1, name: '首页', item: `${SITE_URL}/` }
    ]
    if (cleanPath && cleanPath !== '') {
      crumbs.push({
        '@type': 'ListItem',
        position: 2,
        name: title,
        item: canonical
      })
    }

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs
    }
    head.push(['script', { type: 'application/ld+json' }, JSON.stringify(breadcrumbSchema)] as unknown as [string, Record<string, string>])

    if (pageData.frontmatter.layout === 'ranking-article' || pageData.frontmatter.layout === 'annual-report' || pageData.frontmatter.layout === 'technical-article' || pageData.frontmatter.layout === 'buying-guide') {
      const articleSchema = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        inLanguage: 'zh-CN',
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL
        },
        dateModified: pageData.frontmatter.updatedAt || '2026-12-20'
      }
      head.push(['script', { type: 'application/ld+json' }, JSON.stringify(articleSchema)] as unknown as [string, Record<string, string>])
    }

    return head
  },
  vite: {
    resolve: {
      alias: {
        '@data': fileURLToPath(new URL('../../src/data', import.meta.url))
      }
    }
  },
  themeConfig: {
    siteTitle: SITE_NAME,
    search: searchConfig,
    nav: [
      { text: '首页', link: '/' },
      { text: '梯子排行榜', link: '/ranking/' },
      { text: '2026 年度榜', link: '/ranking/2026/' },
      { text: '2027 前瞻', link: '/ranking/2027/' },
      { text: '品牌评测', link: '/brands/' },
      { text: '品牌对比', link: '/compare/' },
      { text: '套餐价格榜', link: '/plans/' },
      { text: '购买指南', link: '/guide/' },
      { text: '客户端', link: '/clients/' },
      { text: 'AI 专题', link: '/ai/' },
      { text: '评选方法', link: '/methodology/' },
      { text: 'FAQ', link: '/faq/' }
    ],
    sidebar: {
      '/ranking/': [
        {
          text: '年度与综合榜单',
          items: [
            { text: '梯子推荐榜总览', link: '/ranking/' },
            { text: '2026 年度梯子排行榜', link: '/ranking/2026/' },
            { text: '2027 梯子选购前瞻榜', link: '/ranking/2027/' }
          ]
        },
        {
          text: '按需求专题榜',
          items: [
            { text: '性价比梯子推荐榜', link: '/ranking/value/' },
            { text: '便宜梯子推荐榜', link: '/ranking/budget/' },
            { text: '稳定梯子推荐榜', link: '/ranking/stability/' },
            { text: '高速梯子推荐榜', link: '/ranking/speed/' },
            { text: '月付梯子推荐榜', link: '/ranking/monthly/' },
            { text: '年付梯子推荐榜', link: '/ranking/annual/' },
            { text: 'AI 专题梯子榜', link: '/ranking/ai/' },
            { text: '新手梯子推荐榜', link: '/ranking/beginners/' }
          ]
        }
      ],
      '/annual/': [
        {
          text: '年度专题报告',
          items: [
            { text: '2026 年度梯子总结', link: '/annual/2026-review/' },
            { text: '2027 梯子选购前瞻', link: '/annual/2027-outlook/' }
          ]
        }
      ],
      '/articles/': [
        {
          text: '技术科普与方法',
          items: [
            { text: 'IEPL 与 IPLC 线路区别', link: '/articles/iepl-vs-iplc/' },
            { text: '流量倍率与每 GB 成本', link: '/articles/traffic-multiplier/' },
            { text: '评价标准与方法论', link: '/methodology/' }
          ]
        }
      ]
    },
    outline: {
      label: '本页目录',
      level: [2, 3]
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdatedText: '最近核验',
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题'
  }
})
