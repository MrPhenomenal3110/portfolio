import { site } from './site'

export const ogImage = `${site.url}/og.png`

export function absolute(path: string) {
  return `${site.url}${path}`
}

type SeoInput = {
  title?: string
  description: string
  path: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
}

export function seo({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
}: SeoInput) {
  const fullTitle = title
    ? `${title} · ${site.name}`
    : `${site.name} · ${site.role}`
  const url = absolute(path)
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:site_name', content: site.name },
      { property: 'og:type', content: type },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: ogImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: `${site.name}, ${site.role}` },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: fullTitle },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: ogImage },
      { name: 'author', content: site.name },
      ...(publishedTime
        ? [{ property: 'article:published_time', content: publishedTime }]
        : []),
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
