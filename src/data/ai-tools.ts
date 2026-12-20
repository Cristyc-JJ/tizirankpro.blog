export interface AiToolItem {
  slug: string
  name: string
  vendor: string
  logo: string
  logoSource: string
  officialSite: string
  platforms: string[]
  scenarios: string[]
  summary: string
  networkTip: string
  verifiedAt: string
}

export const AI_TOOLS_DATA: AiToolItem[] = [
  {
    slug: 'chatgpt',
    name: 'ChatGPT',
    vendor: 'OpenAI',
    logo: '/assets/ai/chatgpt.svg',
    logoSource: 'Wikimedia Commons OpenAI/ChatGPT SVG',
    officialSite: 'https://chatgpt.com/',
    platforms: ['Web', 'iOS', 'Android', 'macOS', 'Windows'],
    scenarios: ['通用问答', '代码辅助', '写作与分析', '多模态对话'],
    summary: 'OpenAI 推出的对话式 AI 助手，支持网页、桌面客户端与移动端，对常用连接地区的稳定性较为敏感。',
    networkTip: '建议固定 1–2 个稳定支持地区，减少频繁切换国家引发人机验证。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'gemini',
    name: 'Gemini',
    vendor: 'Google',
    logo: '/assets/ai/gemini.svg',
    logoSource: 'Simple Icons (googlegemini)',
    officialSite: 'https://gemini.google.com/',
    platforms: ['Web', 'Android', 'iOS'],
    scenarios: ['长文本理解', 'Google 生态协作', '代码与多模态'],
    summary: 'Google 推出的新一代多模态 AI 模型与产品入口，与 Google 账号体系和 Workspace 深度集成。',
    networkTip: '留意账号所在地区设置与当前连接地区保持一致。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'claude',
    name: 'Claude',
    vendor: 'Anthropic',
    logo: '/assets/ai/claude.svg',
    logoSource: 'Simple Icons (anthropic)',
    officialSite: 'https://claude.ai/',
    platforms: ['Web', 'iOS', 'Android', 'Desktop'],
    scenarios: ['长文写作', '软件工程', '逻辑分析'],
    summary: 'Anthropic 推出的 AI 助手，在代码重构、长文本分析与安全对齐方面拥有广泛开发者口碑。',
    networkTip: '避免频繁更换出口地区与高共享低质节点，保持网络连续性。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'deepseek',
    name: 'DeepSeek',
    vendor: 'DeepSeek',
    logo: '/assets/ai/deepseek.svg',
    logoSource: 'Simple Icons (deepseek)',
    officialSite: 'https://chat.deepseek.com/',
    platforms: ['Web', 'iOS', 'Android', 'API'],
    scenarios: ['中文推理', '编程辅助', '开源模型部署'],
    summary: '国内与国际开发者广泛使用的推理与对话 AI 平台，普通直连网络下即可直接访问官方入口。',
    networkTip: '如开启代理规则模式，建议对国内直连规则放行以避免无谓绕路。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'perplexity',
    name: 'Perplexity',
    vendor: 'Perplexity AI',
    logo: '/assets/ai/perplexity.svg',
    logoSource: 'Simple Icons (perplexity)',
    officialSite: 'https://www.perplexity.ai/',
    platforms: ['Web', 'iOS', 'Android', 'macOS'],
    scenarios: ['实时联网检索', '资料引证', '研究对比'],
    summary: '强调来源引用与实时搜索聚合的 AI 搜索引擎，适合调研核验、快速对比与写前资料整理。',
    networkTip: '若遇到加载慢或校验提示，先检查浏览器 DNS 与代理分流模式。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'grok',
    name: 'Grok',
    vendor: 'xAI',
    logo: '/assets/ai/grok.svg',
    logoSource: 'Simple Icons (x)',
    officialSite: 'https://grok.com/',
    platforms: ['Web', 'iOS', 'Android'],
    scenarios: ['实时资讯追踪', '对话问答', '多模态生成'],
    summary: 'xAI 推出的对话模型与独立 Web 入口，强调实时信息获取与社交动态整合能力。',
    networkTip: '建议与其他海外 AI 服务统一走规则分流组，保持节点稳定。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'copilot',
    name: 'GitHub Copilot',
    vendor: 'GitHub / Microsoft',
    logo: '/assets/ai/copilot.svg',
    logoSource: 'Simple Icons (githubcopilot)',
    officialSite: 'https://github.com/features/copilot',
    platforms: ['VS Code', 'JetBrains', 'Web', 'CLI'],
    scenarios: ['代码补全', 'PR 审查', '终端开发辅助'],
    summary: '面向开发者的 AI 编程助手，覆盖主流 IDE 与 GitHub 工作流。',
    networkTip: '桌面 IDE 插件若无法联网，需开启客户端系统代理或 TUN 模式。',
    verifiedAt: '2026-12-20'
  },
  {
    slug: 'google-ai-studio',
    name: 'Google AI Studio',
    vendor: 'Google',
    logo: '/assets/ai/google-ai-studio.svg',
    logoSource: 'Simple Icons (google)',
    officialSite: 'https://aistudio.google.com/',
    platforms: ['Web', 'API'],
    scenarios: ['模型调试', 'Prompt 实验', 'API Key 管理'],
    summary: 'Google 面向开发者的 Gemini 模型试验与 API 管理控制台，支持提示词调试与多模态测试。',
    networkTip: 'CLI 或 SDK 调用时需确保终端环境已正确配置代理环境变量或开启 TUN。',
    verifiedAt: '2026-12-20'
  }
]
