import type { ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@ui-sdk/react/hover-card'
import { ArrowRight } from 'lucide-react'
import type { WorkMeta } from '#/lib/content'
import { listWork } from '#/lib/content'

const toneClass: Record<NonNullable<WorkMeta['tone']>, string> = {
  accent: 'bg-accent text-[#111110]',
  lime: 'bg-lime text-[#111110]',
  ink: 'bg-accent text-[#111110]',
}

export function CaseStudyPreview({
  slug,
  side = 'right',
  onInk = false,
  className,
  children,
}: {
  slug: string
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** The trigger sits on an ink band, so the card's frame and shadow switch to the paper colour to stand out. */
  onInk?: boolean
  className?: string
  children: ReactNode
}) {
  const work = listWork().find((w) => w.slug === slug)
  if (!work) return null

  return (
    <HoverCard delay={300} closeDelay={200}>
      <HoverCardTrigger
        render={<Link to="/work/$slug" params={{ slug }} />}
        className={className}
      >
        {children}
      </HoverCardTrigger>
      <HoverCardContent
        side={side}
        sideOffset={14}
        collisionPadding={16}
        className={`preview-card not-prose max-h-none w-[min(24rem,calc(100vw-2rem))] max-w-none overflow-hidden border-2 bg-card p-0 text-ink ${onInk ? 'preview-card-on-ink border-paper' : 'border-edge'}`}
      >
        <div className={`px-5 pt-4 pb-4 ${toneClass[work.tone ?? 'ink']}`}>
          <div className="flex items-center justify-between gap-3 font-mono text-[0.7rem] tracking-wider uppercase">
            <span>{work.client}</span>
            <span className="shrink-0 opacity-80">{work.period}</span>
          </div>
          <p className="display m-0 mt-2.5 text-2xl">{work.title}</p>
        </div>

        <div className="px-5 py-4">
          <p className="m-0 line-clamp-2 text-sm leading-relaxed text-ink-soft">
            {work.summary}
          </p>
        </div>

        {work.metrics && work.metrics.length > 0 && (
          <dl className="m-0 grid auto-cols-fr grid-flow-col border-t-2 border-edge">
            {work.metrics.slice(0, 3).map((m) => (
              <div
                key={m.label}
                className="flex flex-col border-edge px-4 py-3 [&:not(:last-child)]:border-r-2"
              >
                <dt className="order-2 text-[0.7rem] leading-tight text-ink-soft">
                  {m.label}
                </dt>
                <dd className="display order-1 m-0 text-2xl text-accent-ink">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <Link
          to="/work/$slug"
          params={{ slug }}
          className="group flex items-center justify-between bg-ink px-5 pt-3 pb-4 font-mono text-xs tracking-wider text-paper uppercase no-underline hover:bg-accent hover:text-[#111110]"
        >
          <span className="grow-line">Read the case study</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition group-hover:translate-x-1"
          />
        </Link>
      </HoverCardContent>
    </HoverCard>
  )
}

export function CaseLink({
  slug,
  children,
}: {
  slug: string
  children: ReactNode
}) {
  return (
    <CaseStudyPreview slug={slug} side="bottom" className="font-semibold">
      {children}
    </CaseStudyPreview>
  )
}
