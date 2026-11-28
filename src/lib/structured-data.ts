import { bio, certifications, experience, skills } from './profile'
import { absolute, ogImage } from './seo'
import { companies, site } from './site'

export function jsonLd(data: Record<string, unknown>) {
  return {
    type: 'application/ld+json',
    children: JSON.stringify({ '@context': 'https://schema.org', ...data }),
  }
}

export const personId = `${site.url}/#person`
export const websiteId = `${site.url}/#website`

export const person = {
  '@type': 'Person',
  '@id': personId,
  name: site.name,
  url: site.url,
  image: ogImage,
  jobTitle: site.role,
  description: bio.join(' '),
  email: `mailto:${site.email}`,
  worksFor: {
    '@type': 'Organization',
    name: companies.aistudio.name,
    url: companies.aistudio.url,
  },
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: skills.flatMap((s) => s.items),
  hasCredential: certifications.map((c) => ({
    '@type': 'EducationalOccupationalCredential',
    name: c.name,
    credentialCategory: 'certificate',
    recognizedBy: { '@type': 'Organization', name: c.issuer },
    dateCreated: c.date,
    ...(c.url ? { url: c.url } : {}),
  })),
  hasOccupation: experience.map((r) => ({
    '@type': 'Occupation',
    name: `${r.role}, ${r.org}`,
    startDate: r.dateTime,
  })),
}

export const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: site.name,
  url: site.url,
  description: site.tagline,
  inLanguage: 'en',
  author: { '@id': personId },
  publisher: { '@id': personId },
}

export const authorRef = { '@id': personId }

export function profilePage() {
  return {
    '@type': 'ProfilePage',
    url: absolute('/about'),
    isPartOf: { '@id': websiteId },
    mainEntity: person,
  }
}

export function breadcrumbs(items: Array<{ name: string; path: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absolute(item.path),
    })),
  }
}
