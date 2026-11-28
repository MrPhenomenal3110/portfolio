import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import type { Entry, WorkMeta, WritingMeta } from '#/lib/content'
import { formatDate, kindLabel } from '#/lib/content'

const toneClass: Record<NonNullable<WorkMeta['tone']>, string> = {
  accent: 'bg-accent text-[#111110]',
  lime: 'bg-lime text-[#111110]',
  ink: 'bg-ink text-paper',
}

export function WorkCard({
  work,
  index,
  size = 'md',
}: {
  work: Entry<WorkMeta>
  index: number
  size?: 'md' | 'lg'
}) {
  const tone = toneClass[work.tone ?? 'ink']
  return (
    <Link
      to="/work/$slug"
      params={{ slug: work.slug }}
      className="group block h-full no-underline"
    >
      <div className="lift-face flex h-full flex-col border-2 border-ink bg-card">
        <div
          className={`relative flex items-start justify-between p-5 ${tone}`}
        >
          <span className="font-mono text-xs tracking-wider uppercase">
            {String(index + 1).padStart(2, '0')} · {work.client}
          </span>
          <ArrowUpRight
            aria-hidden="true"
            className="size-6 shrink-0 transition group-hover:rotate-45"
          />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
          <h3
            className={`display m-0 ${size === 'lg' ? 'text-[clamp(2rem,3.6vw,3rem)]' : 'text-[clamp(1.6rem,2.4vw,2.1rem)]'}`}
          >
            {work.title}
          </h3>
          <p className="m-0 text-ink-soft">{work.summary}</p>
          {work.metrics?.[0] && (
            <p className="mt-auto flex items-baseline gap-3 border-t-2 border-line pt-4">
              <span className="display text-3xl text-accent-ink">
                {work.metrics[0].value}
              </span>
              <span className="text-sm text-ink-soft">
                {work.metrics[0].label}
              </span>
            </p>
          )}
        </div>
      </div>
    </Link>
  )
}

export function WritingRow({ post }: { post: Entry<WritingMeta> }) {
  return (
    <Link
      to="/writing/$slug"
      params={{ slug: post.slug }}
      className="writing-row group relative isolate grid gap-3 border-b-2 border-line py-7 no-underline sm:grid-cols-[9rem_1fr_auto] sm:items-baseline sm:gap-8"
    >
      <span className="writing-row-kicker kicker">
        {kindLabel[post.kind]} · {formatDate(post.date)}
      </span>
      <span className="writing-row-body">
        <span className="display block text-[clamp(1.5rem,3vw,2.25rem)]">
          {post.title}
        </span>
        <span className="mt-2 block max-w-2xl text-ink-soft">
          {post.summary}
        </span>
      </span>
      <span className="writing-row-meta kicker hidden sm:grid">
        <span className="writing-row-time">{post.readingMinutes} min</span>
        <span className="writing-row-read" aria-hidden="true">
          Read →
        </span>
      </span>
    </Link>
  )
}

export function Marquee({ items }: { items: Array<string> }) {
  const row = (hidden: boolean) => (
    <div className="marquee-track" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <span key={item} className="flex items-center gap-10 whitespace-nowrap">
          <span className="display text-[clamp(2rem,5vw,4rem)]">{item}</span>
          <span className="text-accent" aria-hidden="true">
            ✺
          </span>
        </span>
      ))}
    </div>
  )
  return (
    <div className="marquee border-y-2 border-ink bg-lime py-5 text-[#111110]">
      {row(false)}
      {row(true)}
    </div>
  )
}
