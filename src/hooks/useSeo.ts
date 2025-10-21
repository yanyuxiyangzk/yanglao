import { useEffect } from 'react'

interface SeoOptions {
  title: string
  description?: string
  keywords?: string[]
}

export function useSeo({ title, description, keywords = [] }: SeoOptions) {
  useEffect(() => {
    if (title) {
      document.title = title
    }

    const descTag = document.querySelector('meta[name="description"]') as HTMLMetaElement | null
    if (description) {
      if (descTag) {
        descTag.setAttribute('content', description)
      } else {
        const meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        meta.setAttribute('content', description)
        document.head.appendChild(meta)
      }
    }

    const kwTag = document.querySelector('meta[name="keywords"]') as HTMLMetaElement | null
    const kwContent = keywords.length ? keywords.join(',') : ''
    if (kwContent) {
      if (kwTag) {
        kwTag.setAttribute('content', kwContent)
      } else {
        const meta = document.createElement('meta')
        meta.setAttribute('name', 'keywords')
        meta.setAttribute('content', kwContent)
        document.head.appendChild(meta)
      }
    }
  }, [title, description, keywords])
}

export default useSeo