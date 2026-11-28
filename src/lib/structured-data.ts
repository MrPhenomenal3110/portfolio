import { certifications, experience, skills } from './profile'
import { companies, site } from './site'

export function jsonLd(data: Record<string, unknown>) {
  return {
    type: 'application/ld+json',
    children: JSON.stringify({ '@context': 'https://schema.org', ...data }),
  }
}

export const person = {
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  description: site.tagline,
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
