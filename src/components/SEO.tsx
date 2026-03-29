import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
}

const defaultSEO = {
  title: '华企智能 - AI智能体定制与开发 | GEO搜索优化 | AI数字员工',
  description: '华企智能是一家专注于AI技术应用的创新科技企业，提供AI智能体定制开发、GEO大模型搜索优化、AI数字员工部署等服务，帮助企业实现数字化、智能化转型。',
  keywords: 'AI智能体,AI定制开发,GEO优化,AI搜索优化,ChatGPT优化,文心一言优化,AI数字员工,智能体定制,企业AI转型,大模型应用',
  image: 'https://www.agentflowx.top/og-image.jpg',
  url: 'https://www.agentflowx.top/',
  type: 'website' as const,
}

export function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
}: SEOProps) {
  const seo = { ...defaultSEO, title, description, keywords, image, url }

  useEffect(() => {
    // Update title
    document.title = seo.title

    // Update meta tags
    const updateMeta = (name: string, content: string, isProperty = false) => {
      let element = document.querySelector(isProperty ? `meta[property="${name}"]` : `meta[name="${name}"]`)
      if (!element) {
        element = document.createElement('meta')
        if (isProperty) {
          element.setAttribute('property', name)
        } else {
          element.setAttribute('name', name)
        }
        document.head.appendChild(element)
      }
      element.setAttribute('content', content)
    }

    if (seo.description) updateMeta('description', seo.description)
    if (seo.keywords) updateMeta('keywords', seo.keywords)
    
    // Open Graph
    if (seo.url) updateMeta('og:url', seo.url, true)
    if (seo.title) updateMeta('og:title', seo.title, true)
    if (seo.description) updateMeta('og:description', seo.description, true)
    if (seo.image) updateMeta('og:image', seo.image, true)
    if (seo.type) updateMeta('og:type', seo.type, true)

    // Twitter Card
    updateMeta('twitter:card', 'summary_large_image')
    if (seo.url) updateMeta('twitter:url', seo.url)
    if (seo.title) updateMeta('twitter:title', seo.title)
    if (seo.description) updateMeta('twitter:description', seo.description)
    if (seo.image) updateMeta('twitter:image', seo.image)

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', seo.url || defaultSEO.url)

  }, [seo])

  return null
}
