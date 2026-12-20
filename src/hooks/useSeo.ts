import { useEffect } from 'react'
import { site } from '@/data/site'

interface SeoOptions {
  title?: string
  description?: string
  keywords?: string
  url?: string
}

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export function useSeo({
  title,
  description,
  keywords,
  url,
}: SeoOptions = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${site.office.name}`
      : site.seo.siteTitle
    const desc = description ?? site.seo.siteDescription
    const kw = keywords ?? site.seo.keywords

    document.title = fullTitle

    setMeta('description', desc)
    setMeta('keywords', kw)
    setMeta('og:title', fullTitle, 'property')
    setMeta('og:description', desc, 'property')
    setMeta('og:site_name', site.office.name, 'property')
    setMeta('twitter:title', fullTitle)
    setMeta('twitter:description', desc)
    if (url) setMeta('og:url', url, 'property')

    let canonical = document.querySelector('link[rel="canonical"]')
    if (url) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.setAttribute('rel', 'canonical')
        document.head.appendChild(canonical)
      }
      canonical.setAttribute('href', url)
    } else if (canonical) {
      canonical.remove()
    }
  }, [title, description, keywords, url])
}