import {
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import { join } from 'node:path'
import { parse } from 'yaml'
import { bio, certifications, experience, skills } from '../src/lib/profile'
import { companies, site } from '../src/lib/site'

const root = join(import.meta.dirname, '..')
const contentDir = join(root, 'src/content')
const publicDir = join(root, 'public')

// Absolute URLs need the deployed domain; without SITE_URL, links stay relative and no sitemap is written.
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/$/, '')
const url = (path: string) => `${siteUrl}${path}`

type Entry = {
  slug: string
  meta: Record<string, any>
  body: string
}

function load(collection: 'work' | 'writing'): Array<Entry> {
  const dir = join(contentDir, collection)
  return readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((file) => {
      const raw = readFileSync(join(dir, file), 'utf8')
      const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
      if (!match)
        throw new Error(`Missing frontmatter in ${collection}/${file}`)
      return {
        slug: file.replace(/\.mdx$/, ''),
        meta: parse(match[1]),
        body: match[2]
          .trim()
          .replace(
            /<CaseLink slug="([^"]+)">([\s\S]*?)<\/CaseLink>/g,
            (_, slug: string, text: string) =>
              `[${text}](${url(`/work/${slug}.md`)})`,
          ),
      }
    })
}

const work = load('work').sort((a, b) => a.meta.order - b.meta.order)
const writing = load('writing').sort((a, b) =>
  String(b.meta.date).localeCompare(String(a.meta.date)),
)

function workMarkdown({ slug, meta, body }: Entry) {
  const metrics = (meta.metrics ?? [])
    .map(
      (m: { value: string; label: string }) => `- **${m.value}**: ${m.label}`,
    )
    .join('\n')
  return [
    `# ${meta.title}`,
    '',
    `> ${meta.summary}`,
    '',
    `- Client: ${meta.client}`,
    `- Role: ${meta.role}`,
    `- Period: ${meta.period}`,
    `- Stack: ${meta.stack.join(', ')}`,
    `- URL: ${url(`/work/${slug}`)}`,
    ...(metrics ? ['', '## Key numbers', '', metrics] : []),
    '',
    body,
    '',
  ].join('\n')
}

function writingMarkdown({ slug, meta, body }: Entry) {
  return [
    `# ${meta.title}`,
    '',
    `> ${meta.summary}`,
    '',
    `- Type: ${meta.kind}`,
    `- Published: ${meta.date}`,
    `- Tags: ${meta.tags.join(', ')}`,
    ...(meta.related?.length
      ? [
          `- About: ${meta.related
            .map((r: string) => url(`/work/${r}.md`))
            .join(', ')}`,
        ]
      : []),
    `- URL: ${url(`/writing/${slug}`)}`,
    '',
    body,
    '',
  ].join('\n')
}

function aboutMarkdown() {
  const roles = experience
    .map((r) =>
      [
        `### ${r.role}, ${r.org} (${r.time})`,
        `Company site: ${companies[r.company].url}`,
        '',
        ...r.points.map((p) => `- ${p}`),
      ].join('\n'),
    )
    .join('\n\n')
  const toolbox = skills
    .map((s) => `- ${s.group}: ${s.items.join(', ')}`)
    .join('\n')
  return [
    `# About ${site.name}`,
    '',
    bio.join(' '),
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- LinkedIn: ${site.links.linkedin}`,
    `- GitHub: ${site.links.github}`,
    '',
    '## Experience',
    '',
    roles,
    '',
    '## Certifications',
    '',
    ...certifications.map(
      (c) =>
        `- ${c.name} (${c.issuer}, ${new Date(`${c.date}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })})${c.url ? `: ${c.url}` : ''}`,
    ),
    '',
    '## Toolbox',
    '',
    toolbox,
    '',
  ].join('\n')
}

const llms = [
  `# ${site.name}`,
  '',
  `> ${site.role}. ${site.tagline.replace(/^Forward deployed engineer\.\s*/i, '')}`,
  '',
  bio.join(' '),
  '',
  'Client names are withheld in case studies; everything else is as it happened. Each page below has a clean Markdown version.',
  '',
  '## About',
  '',
  `- [About ${site.name}](${url('/about.md')}): bio, experience, toolbox and contact`,
  '',
  '## Case studies',
  '',
  ...work.map(
    (w) =>
      `- [${w.meta.title}](${url(`/work/${w.slug}.md`)}): ${w.meta.summary}`,
  ),
  '',
  '## Writing',
  '',
  ...writing.map(
    (w) =>
      `- [${w.meta.title}](${url(`/writing/${w.slug}.md`)}): ${w.meta.summary}`,
  ),
  '',
  '## Optional',
  '',
  `- [Everything in one file](${url('/llms-full.txt')}): the about page, every case study and every post`,
  '',
].join('\n')

const full = [
  `# ${site.name}: everything`,
  '',
  aboutMarkdown(),
  '---',
  '',
  ...work.flatMap((w) => [workMarkdown(w), '---', '']),
  ...writing.flatMap((w) => [writingMarkdown(w), '---', '']),
].join('\n')

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  '# Agents: start at /llms.txt for a Markdown index of this site.',
  ...(siteUrl ? [`Sitemap: ${url('/sitemap.xml')}`] : []),
  '',
].join('\n')

for (const dir of ['work', 'writing']) {
  rmSync(join(publicDir, dir), { recursive: true, force: true })
  mkdirSync(join(publicDir, dir), { recursive: true })
}
for (const w of work)
  writeFileSync(join(publicDir, 'work', `${w.slug}.md`), workMarkdown(w))
for (const w of writing) {
  writeFileSync(join(publicDir, 'writing', `${w.slug}.md`), writingMarkdown(w))
}
writeFileSync(join(publicDir, 'about.md'), aboutMarkdown())
writeFileSync(join(publicDir, 'llms.txt'), llms)
writeFileSync(join(publicDir, 'llms-full.txt'), full)
writeFileSync(join(publicDir, 'robots.txt'), robots)

if (siteUrl) {
  const pages = ['/', '/work', '/writing', '/about']
    .concat(work.map((w) => `/work/${w.slug}`))
    .concat(writing.map((w) => `/writing/${w.slug}`))
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pages.map((p) => `  <url><loc>${url(p)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
  writeFileSync(join(publicDir, 'sitemap.xml'), sitemap)
} else {
  rmSync(join(publicDir, 'sitemap.xml'), { force: true })
}

console.log(
  `agent files: ${work.length} case studies, ${writing.length} posts${siteUrl ? `, sitemap for ${siteUrl}` : ', no SITE_URL so no sitemap'}`,
)
