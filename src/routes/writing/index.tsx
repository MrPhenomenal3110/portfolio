import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { WritingRow } from '#/components/cards'
import { WritingFilter } from '#/components/WritingFilter'
import type { WritingKind } from '#/lib/content'
import { kindLabel, listWriting } from '#/lib/content'
import { seo } from '#/lib/seo'
import { breadcrumbs, jsonLd } from '#/lib/structured-data'

export const Route = createFileRoute('/writing/')({
  head: () => {
    const base = seo({
      title: 'Writing',
      description:
        'Essays and opinions by Prem Shah on building AI that gets adopted: forward deployed engineering, and why AI products are state machine problems.',
      path: '/writing',
    })
    return {
      ...base,
      links: [
        ...base.links,
        {
          rel: 'alternate',
          type: 'application/rss+xml',
          title: 'Prem Shah · Writing',
          href: '/rss.xml',
        },
      ],
      scripts: [
        jsonLd(
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Writing', path: '/writing' },
          ]),
        ),
      ],
    }
  },
  component: WritingIndex,
})

type Filter = 'all' | WritingKind

function WritingIndex() {
  const posts = listWriting()
  // Only offer a tab for kinds that have posts, so an empty tab never shows.
  const filters: Array<{ value: Filter; label: string }> = [
    { value: 'all', label: 'All' },
    ...(Object.keys(kindLabel) as Array<WritingKind>)
      .filter((k) => posts.some((p) => p.kind === k))
      .map((k) => ({ value: k, label: `${kindLabel[k]}s` })),
  ]
  const [filter, setFilter] = useState<Filter>('all')
  const shown =
    filter === 'all' ? posts : posts.filter((p) => p.kind === filter)

  return (
    <section className="wrap py-20">
      <p className="kicker">Writing · {posts.length} pieces</p>
      <h1 className="display mt-4 text-[clamp(3.5rem,12vw,10rem)]">
        Takes &amp; <span className="serif-accent text-accent">notes</span>.
      </h1>
      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-soft">
        Essays on building AI products, and opinions on where tech is heading.
      </p>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4">
        <WritingFilter<Filter>
          value={filter}
          options={filters}
          onChange={setFilter}
        />
        <p className="kicker m-0" aria-live="polite">
          {shown.length} {shown.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      <div className="mt-6 border-t-2 border-ink">
        {shown.map((post) => (
          <WritingRow key={post.slug} post={post} />
        ))}
        {shown.length === 0 && (
          <p className="py-12 text-ink-soft">Nothing here yet. Soon.</p>
        )}
      </div>
    </section>
  )
}
