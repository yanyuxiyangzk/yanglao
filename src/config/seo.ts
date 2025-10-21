export interface OgConfig {
  type?: 'website' | 'article' | string
  title?: string
  description?: string
  image?: string
  url?: string
  site_name?: string
}

export interface TwitterConfig {
  card?: 'summary' | 'summary_large_image'
  title?: string
  description?: string
  image?: string
  site?: string // @handle
}

export interface SiteSeoConfig {
  siteName: string
  defaultTitle: string
  defaultDescription: string
  defaultKeywords: string[]
  baseUrl?: string
  locale?: string
  og: OgConfig
  twitter?: TwitterConfig
}

export const siteSeo: SiteSeoConfig = {
  siteName: '悦心养老',
  defaultTitle: '悦心养老 - 高品质养老服务',
  defaultDescription:
    '悦心养老提供泊心庭、怡心居、老年大学、专业咨询等全面养老服务，专业团队与适老化设计，守护长者幸福晚年。',
  defaultKeywords: ['养老服务', '泊心庭', '怡心居', '老年大学', '专业咨询', '康养', '新闻资讯'],
  baseUrl: (import.meta as any)?.env?.VITE_SITE_BASE_URL || '',
  locale: 'zh-CN',
  og: {
    type: 'website',
    site_name: '悦心养老',
    image: (import.meta as any)?.env?.VITE_DEFAULT_OG_IMAGE || undefined,
  },
  twitter: {
    card: 'summary_large_image',
    site: (import.meta as any)?.env?.VITE_TWITTER_HANDLE || undefined,
  },
}