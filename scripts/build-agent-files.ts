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

// SITE_URL overrides the canonical domain, for example on a preview deployment.
const siteUrl = (process.env.SITE_URL ?? site.url).replace(/\/$/, '')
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
  '## Key facts',
  '',
  `- Name: ${site.name}`,
  `- Role: ${site.role} at ${companies.aistudio.name} (${companies.aistudio.url}), engineering hire #3, since June 2025`,
  `- Known for: Signal, a GTM outreach engine that took sales reps from ~12 to ~115 accounts reached a month, running at 5+ PE portfolio companies; Signal for Deals, thesis-led deal origination for a PE firm; a GTM factory producing personalised demos and videos in 3 to 4 hours`,
  `- Focus: embedding AI into existing workflows (CRM, inbox, WhatsApp), GTM engineering, MCP servers, voice agents`,
  `- Website: ${siteUrl}`,
  `- LinkedIn: ${site.links.linkedin}`,
  `- GitHub: ${site.links.github}`,
  `- Contact: ${site.email}`,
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

const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Meta-ExternalAgent',
  'Bytespider',
  'cohere-ai',
  'DuckAssistBot',
]

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  '# AI crawlers are welcome. Start at /llms.txt for a Markdown index of this site.',
  ...aiCrawlers.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
  `Sitemap: ${url('/sitemap.xml')}`,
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

const latestPost = writing[0]?.meta.date as string | undefined
const sitemapEntries: Array<{
  path: string
  lastmod?: string
  priority: string
}> = [
  { path: '/', lastmod: latestPost, priority: '1.0' },
  { path: '/about', priority: '0.9' },
  { path: '/work', priority: '0.9' },
  { path: '/writing', lastmod: latestPost, priority: '0.8' },
  ...work.map((w) => ({ path: `/work/${w.slug}`, priority: '0.8' })),
  ...writing.map((w) => ({
    path: `/writing/${w.slug}`,
    lastmod: String(w.meta.date),
    priority: '0.7',
  })),
]
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapEntries.map(
    (e) =>
      `  <url><loc>${url(e.path)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}<priority>${e.priority}</priority></url>`,
  ),
  '</urlset>',
  '',
].join('\n')
writeFileSync(join(publicDir, 'sitemap.xml'), sitemap)

const xml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
const rss = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
  '  <channel>',
  `    <title>${xml(site.name)} · Writing</title>`,
  `    <link>${url('/writing')}</link>`,
  `    <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml" />`,
  `    <description>${xml('Essays, opinions and notes on building AI that gets adopted.')}</description>`,
  '    <language>en</language>',
  ...writing.map((w) =>
    [
      '    <item>',
      `      <title>${xml(w.meta.title)}</title>`,
      `      <link>${url(`/writing/${w.slug}`)}</link>`,
      `      <guid isPermaLink="true">${url(`/writing/${w.slug}`)}</guid>`,
      `      <pubDate>${new Date(`${w.meta.date}T00:00:00Z`).toUTCString()}</pubDate>`,
      `      <description>${xml(w.meta.summary)}</description>`,
      '    </item>',
    ].join('\n'),
  ),
  '  </channel>',
  '</rss>',
  '',
].join('\n')
writeFileSync(join(publicDir, 'rss.xml'), rss)

console.log(
  `agent files: ${work.length} case studies, ${writing.length} posts, sitemap and RSS for ${siteUrl}`,
)
