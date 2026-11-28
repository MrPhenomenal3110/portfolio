import type { MDXContent } from 'mdx/types'

export type Metric = { value: string; label: string }

export type WorkMeta = {
  title: string
  summary: string
  description?: string
  client: string
  role: string
  period: string
  stack: Array<string>
  metrics?: Array<Metric>
  order: number
  featured?: boolean
  tone?: 'accent' | 'lime' | 'ink'
}

export type WritingKind = 'essay' | 'opinion' | 'note'

export type WritingMeta = {
  title: string
  summary: string
  description?: string
  date: string
  kind: WritingKind
  tags: Array<string>
  related?: Array<string>
}

type Module<T> = {
  default: MDXContent
  frontmatter: T & { readingMinutes: number }
}

export type Entry<T> = T & { slug: string; readingMinutes: number }

const workModules = import.meta.glob<Module<WorkMeta>>(
  '../content/work/*.mdx',
  {
    eager: true,
  },
)
const writingModules = import.meta.glob<Module<WritingMeta>>(
  '../content/writing/*.mdx',
  { eager: true },
)

function slugOf(path: string) {
  return path
    .split('/')
    .pop()!
    .replace(/\.mdx$/, '')
}

function collect<T>(modules: Record<string, Module<T>>) {
  return Object.entries(modules).map(([path, mod]) => ({
    ...mod.frontmatter,
    slug: slugOf(path),
    Component: mod.default,
  }))
}

const work = collect(workModules).sort((a, b) => a.order - b.order)
const writing = collect(writingModules).sort((a, b) =>
  b.date.localeCompare(a.date),
)

export function listWork(): Array<Entry<WorkMeta>> {
  return work.map(({ Component: _, ...meta }) => meta)
}

export function getWork(slug: string) {
  return work.find((w) => w.slug === slug)
}

export function listWriting(): Array<Entry<WritingMeta>> {
  return writing.map(({ Component: _, ...meta }) => meta)
}

export function getWriting(slug: string) {
  return writing.find((w) => w.slug === slug)
}

export const kindLabel: Record<WritingKind, string> = {
  essay: 'Essay',
  opinion: 'Opinion',
  note: 'Note',
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export function relatedWriting(workSlug: string) {
  return listWriting().filter((w) => w.related?.includes(workSlug))
}

export function formatMonth(isoMonth: string) {
  return new Date(`${isoMonth.slice(0, 7)}-01T00:00:00Z`).toLocaleDateString(
    'en-GB',
    {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    },
  )
}
