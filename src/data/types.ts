export type VerificationStatus = 'pending_phase2' | 'in_review' | 'verified'
export type BillingCycle = 'monthly' | 'quarterly' | 'annual'
export type NeedTag = 'stability' | 'value' | 'budget' | 'speed' | 'ai' | 'multi-device' | 'monthly' | 'annual' | 'beginners'
export type LineCategory = 'iepl' | 'iplc' | 'bgp' | 'relay' | 'unverified'

export interface BrandRecord {
  id: string
  slug: string
  name: string
  englishCode: string
  monogram: string
  logo: string
  tier: 'editorial_slot' | 'comparison_slot'
  featuredCommercial?: boolean
  highlightPlan?: string
  couponHint?: string
  disclosureNote: string
  summary: string
  rankSlot: number
  boardBadges: NeedTag[]
  lineCategory: LineCategory
  lineLabel: string
  regions: string[]
  clients: string[]
  monthlyPriceLabel: string
  annualPriceLabel: string
  trafficLabel: string
  costPerGbLabel: string
  verificationStatus: VerificationStatus
  verificationLabel: string
  verifiedAt: string | null
  sourceLabel: string
  pros: string[]
  watchouts: string[]
  /** 第二阶段核验完成后再填入正式购买链接，第一阶段保持空值 */
  officialLink: string | null
}

export interface PlanRecord {
  id: string
  brandId: string
  brandName: string
  planName: string
  cycle: BillingCycle
  priceLabel: string
  normalizedMonthlyLabel: string
  trafficLabel: string
  costPerGbLabel: string
  conditions: string
  verificationStatus: VerificationStatus
  sourceNote: string
}

export interface RankingMeta {
  slug: string
  path: string
  title: string
  shortTitle: string
  version: string
  publishedAt: string
  verifiedAt: string
  boardType: 'editorial' | 'value' | 'lab'
  description: string
  basis: string
  methodology: string
  dataSource: string
  filterTag: NeedTag | 'all' | '2026' | '2027'
  isPrediction?: boolean
  updateLog: Array<{ date: string; note: string }>
}

export interface HistoryEntry {
  date: string
  version: string
  scope: string
  summary: string
  status: 'completed' | 'scheduled'
}

export interface FaqItem {
  question: string
  answer: string
  category: string
}
