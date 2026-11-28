import { Link, createFileRoute } from '@tanstack/react-router'
import { Button } from '@ui-sdk/react/button'
import { ArrowRight, ArrowUpRight, Radio } from 'lucide-react'
import { Marquee, WorkCard, WritingRow } from '#/components/cards'
import { CaseStudyPreview } from '#/components/CaseStudyPreview'
import { WorkMap } from '#/components/WorkMap'
import { SignalPreview } from '#/components/SignalPreview'
import { listWork, listWriting } from '#/lib/content'
import type { CompanyId } from '#/lib/site'
import { companies, site } from '#/lib/site'

type HeroVariant = 'signal' | 'type' | 'now'
const heroVariants: Array<HeroVariant> = ['signal', 'type', 'now']

export const Route = createFileRoute('/')({
  validateSearch: (
    search: Record<string, unknown>,
  ): { hero?: HeroVariant } => ({
    hero: heroVariants.find((v) => v === search.hero),
  }),
  component: Home,
})

const aistudioWins = [
  {
    value: '10×',
    label:
      'more accounts reached by every sales rep using Signal, the GTM outreach engine on steroids I built',
    slug: 'ai-gtm-outreach-platform',
  },
  {
    value: '5+',
    label: 'portfolio companies running Signal in parallel',
    slug: 'ai-gtm-outreach-platform',
  },
  {
    value: '4 days',
    label: 'from fork to a working deal-origination platform',
    slug: 'signal-for-deals',
  },
  {
    value: '3–4 hrs',
    label: 'from prospect name to a personalised demo + video',
    slug: 'outreach-platform-factory',
  },
]

const previousStats: Array<{
  company: CompanyId
  value: string
  label: string
}> = [
  {
    company: 'scaler',
    value: '10k+',
    label: 'students served by systems I shipped',
  },
  {
    company: 'bot9',
    value: '3k+',
    label: 'daily active users on features I built',
  },
  {
    company: 'bhashini',
    value: 'GPAI ’23',
    label: 'presented our work at the Global Partnership on AI Summit',
  },
]

function CompanyBadge({ id }: { id: CompanyId }) {
  const c = companies[id]
  return (
    <span className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white p-1">
      <img src={c.logo} alt="" className="size-full min-h-0 object-contain" />
    </span>
  )
}

const capabilities = [
  'AI agents',
  'GTM automation',
  'CRM integrations',
  'Voice agents',
  'MCP servers',
  'Document intelligence',
  'Full-stack product',
]

function Home() {
  const { hero = 'signal' } = Route.useSearch()
  const work = listWork()
  const featured = work.filter((w) => w.featured)
  const writing = listWriting().slice(0, 3)

  return (
    <>
      <section className="grain overflow-hidden">
        <div className="wrap pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-14">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="kicker rise flex items-center gap-3">
                <span className="inline-block size-2.5 animate-pulse rounded-full bg-accent" />
                Prem Shah · {site.role}
              </p>
              {hero === 'type' ? (
                <h1 className="display rise mt-6 text-[clamp(3.25rem,10.5vw,8.75rem)] [animation-delay:80ms]">
                  Building AI where
                  <span className="block text-ink-soft">
                    the <span className="serif-accent text-accent">work</span>{' '}
                    happens.
                  </span>
                </h1>
              ) : (
                <h1 className="display rise mt-6 text-[clamp(3.5rem,11vw,9rem)] [animation-delay:80ms] lg:text-[clamp(4rem,6.2vw,6.75rem)]">
                  Building AI
                  <span className="block text-ink-soft">
                    where the{' '}
                    <span className="serif-accent text-accent">work</span>
                  </span>
                  <span className="block">happens.</span>
                </h1>
              )}
              <p className="rise m-0 mt-8 max-w-xl text-xl leading-relaxed [animation-delay:160ms]">
                I sit with teams, learn how they actually work, and build AI
                tools that fit right in. My latest, <SignalPreview />, had sales
                reps onboarded in no time and now runs their outreach across a
                PE’s multiple portfolio companies.
              </p>
              <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:200ms]">
                <Button className="btn btn-solid" render={<Link to="/work" />}>
                  <span className="btn-face">
                    See the work{' '}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Button>
                <Button
                  className="btn btn-ghost"
                  render={<Link to="/writing" />}
                >
                  <span className="btn-face">Read my takes</span>
                </Button>
              </div>
            </div>
            {hero === 'now' ? (
              <NowBuilding />
            ) : hero === 'signal' ? (
              <div className="hidden lg:block">
                <WorkMap />
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <Marquee items={capabilities} />

      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">Selected work</p>
            <h2 className="display mt-3 text-[clamp(2.5rem,7vw,5.5rem)]">
              Case <span className="serif-accent">studies</span>
            </h2>
          </div>
          <p className="max-w-sm text-ink-soft">
            AI embedded into how real teams already work, and the results it
            delivered.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {featured.map((w, i) => (
            <div key={w.slug} className={i === 0 ? 'lg:col-span-2' : undefined}>
              <WorkCard work={w} index={i} size={i === 0 ? 'lg' : 'md'} />
            </div>
          ))}
        </div>
        <Link
          to="/work"
          className="link-underline mt-10 inline-flex items-center gap-2 font-mono text-sm tracking-wide uppercase"
        >
          All {work.length} projects{' '}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </section>

      <section className="border-y-2 border-ink bg-ink text-paper">
        <div className="wrap py-12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={companies.aistudio.url}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 no-underline"
            >
              <CompanyBadge id="aistudio" />
              <span className="font-mono text-xs tracking-wider uppercase text-paper/80 group-hover:text-accent">
                {companies.aistudio.name} ↗
              </span>
            </a>
            <span className="font-mono text-xs tracking-wider uppercase text-paper/60">
              {site.role} · #3 engineering hire · Jun 2025 – now
            </span>
          </div>
          <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-px bg-paper/15 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {aistudioWins.map((w) => (
              <li key={w.label} className="bg-ink">
                <CaseStudyPreview
                  slug={w.slug}
                  className="group flex h-full flex-col items-center gap-2 px-4 py-6 text-center no-underline sm:px-6"
                >
                  <span className="display text-[clamp(2.75rem,5vw,4.25rem)] text-accent">
                    {w.value}
                  </span>
                  <span className="text-sm text-paper/75">{w.label}</span>
                  <span className="mt-auto pt-2 font-mono text-[0.7rem] tracking-wider uppercase text-paper/50 group-hover:text-accent">
                    Case study →
                  </span>
                </CaseStudyPreview>
              </li>
            ))}
          </ul>

          <p className="kicker mt-12 !text-paper/60">Previously</p>
          <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-px bg-paper/15 p-0 sm:grid-cols-3">
            {previousStats.map((s) => {
              const c = companies[s.company]
              return (
                <li key={s.company} className="bg-ink">
                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col items-center gap-3 px-4 py-6 text-center no-underline sm:px-6"
                  >
                    <span className="flex items-center gap-2.5">
                      <CompanyBadge id={s.company} />
                      <span className="font-mono text-xs tracking-wider uppercase text-paper/80 group-hover:text-accent">
                        {c.name} ↗
                      </span>
                    </span>
                    <span className="display text-[clamp(2.25rem,4vw,3.25rem)] text-accent">
                      {s.value}
                    </span>
                    <span className="text-sm text-paper/75">{s.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="wrap py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker">Writing</p>
            <h2 className="display mt-3 text-[clamp(2.5rem,7vw,5.5rem)]">
              Opinions, <span className="serif-accent">loosely held</span>
            </h2>
          </div>
          <Link
            to="/writing"
            className="link-underline inline-flex items-center gap-2 font-mono text-sm tracking-wide uppercase"
          >
            All writing <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <div className="mt-10 border-t-2 border-ink">
          {writing.map((post) => (
            <WritingRow key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  )
}

function NowBuilding() {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: 'ai-gtm-outreach-platform' }}
      className="rise group block w-full max-w-sm border-2 border-ink bg-card no-underline shadow-[8px_8px_0_var(--ink)] transition duration-200 [animation-delay:200ms] hover:shadow-[12px_12px_0_var(--ink)]"
    >
      <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
        <span className="kicker flex items-center gap-2 !text-ink">
          <Radio aria-hidden="true" className="size-4 text-accent" />
          Now building
        </span>
        <span className="size-2 animate-pulse rounded-full bg-accent" />
      </div>
      <div className="p-5">
        <p className="display m-0 text-4xl">
          Signal, <span className="serif-accent text-accent-ink">phase 2</span>
        </p>
        <p className="m-0 mt-2 text-ink-soft">
          Taking deals from first meeting to close:
        </p>
        <ul className="m-0 mt-4 list-none space-y-2 p-0">
          {[
            'WhatsApp meeting recaps',
            'Pre-meeting research briefs',
            'AI follow-up emails',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2.5">
              <span aria-hidden="true" className="text-accent">
                →
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center justify-between bg-ink px-5 py-3 font-mono text-xs tracking-wider text-paper uppercase">
        Read the case study
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition group-hover:translate-x-1"
        />
      </div>
    </Link>
  )
}
