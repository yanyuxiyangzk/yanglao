import { useEffect } from 'react'
import { siteSeo } from '@/config/seo'

interface JsonLd {
  '@context': 'https://schema.org'
  '@type': string
  [key: string]: any
}

interface SeoOptions {
  title?: string
  description?: string
  keywords?: string[]
  url?: string
  image?: string
  og?: Partial<typeof siteSeo.og>
  twitter?: Partial<typeof siteSeo.twitter>
  jsonLd?: JsonLd | JsonLd[]
}

const ensureMeta = (name: string, content: string, attr: 'name' | 'property' = 'name') => {
  if (!content) return
  const selector = attr === 'name' ? `meta[name="${name}"]` : `meta[property="${name}"]`
  const tag = document.querySelector(selector) as HTMLMetaElement | null
  if (tag) {
    tag.setAttribute('content', content)
  } else {
    const meta = document.createElement('meta')
    meta.setAttribute(attr, name)
    meta.setAttribute('content', content)
    document.head.appendChild(meta)
  }
}

const ensureJsonLd = (data: JsonLd | JsonLd[]) => {
  if (!data) return
  const id = 'app-jsonld'
  let script = document.getElementById(id) as HTMLScriptElement | null
  const json = Array.isArray(data) ? data : [data]
  const content = JSON.stringify(json)
  if (script) {
    script.textContent = content
  } else {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.id = id
    script.textContent = content
    document.head.appendChild(script)
  }
}

export function useSeo(options: SeoOptions = {}) {
  const {
    title = siteSeo.defaultTitle,
    description = siteSeo.defaultDescription,
    keywords = siteSeo.defaultKeywords,
    url = siteSeo.baseUrl,
    image = siteSeo.og.image,
    og = {},
    twitter = {},
    jsonLd,
  } = options

  useEffect(() => {
    // Title
    document.title = title

    // Basic meta
    ensureMeta('description', description)
    ensureMeta('keywords', keywords.join(','))
    ensureMeta('og:type', og.type || siteSeo.og.type || 'website', 'property')
    ensureMeta('og:title', og.title || title, 'property')
    ensureMeta('og:description', og.description || description, 'property')
    ensureMeta('og:image', og.image || image || '', 'property')
    ensureMeta('og:url', og.url || url || window.location.href, 'property')
    ensureMeta('og:site_name', siteSeo.og.site_name || siteSeo.siteName, 'property')

    // Twitter
    const tw = { ...siteSeo.twitter, ...twitter }
    ensureMeta('twitter:card', tw?.card || 'summary', 'name')
    ensureMeta('twitter:title', tw?.title || title, 'name')
    ensureMeta('twitter:description', tw?.description || description, 'name')
    ensureMeta('twitter:image', tw?.image || image || '', 'name')
    ensureMeta('twitter:site', tw?.site || '', 'name')

    // Locale
    ensureMeta('og:locale', siteSeo.locale || 'zh-CN', 'property')

    // JSON-LD
    if (jsonLd) {
      ensureJsonLd(jsonLd)
    }
  }, [title, description, keywords.join(','), url, image, JSON.stringify(og), JSON.stringify(twitter), JSON.stringify(jsonLd)])
}

export default useSeo