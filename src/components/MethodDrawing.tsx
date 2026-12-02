import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { CaseStudyPreview } from './CaseStudyPreview'

// Each stage of a deployment, drawn as a small technical figure (viewBox 0 0 120 56).
// Strokes use pathLength=1 so they can draw themselves in on load.
const P = { pathLength: 1 } as const

const figures: Record<string, ReactNode> = {
  // A vague, dashed brief tightens into one clear problem.
  discover: (
    <>
      <path
        className="dwg-dash"
        d="M8 14 C 20 6, 34 10, 44 12 C 52 14, 54 26, 50 34 C 46 44, 30 48, 18 44 C 8 40, 2 24, 8 14 Z"
      />
      <path {...P} d="M58 28 H 76 M70 23 L 76 28 L 70 33" />
      <rect {...P} x="82" y="16" width="30" height="24" />
      <circle {...P} className="dwg-accent" cx="97" cy="28" r="3.5" />
    </>
  ),
  // Every state the work can be in, mapped before anything is built.
  map: (
    <>
      <circle {...P} cx="12" cy="28" r="6" />
      <circle {...P} cx="46" cy="28" r="6" />
      <circle {...P} cx="80" cy="14" r="6" />
      <circle {...P} cx="80" cy="42" r="6" />
      <circle {...P} className="dwg-accent" cx="110" cy="28" r="6" />
      <path
        {...P}
        d="M18 28 H 38 M35 25 L 40 28 L 35 31 M51 25 L 73 16 M51 31 L 73 40 M86 16 L 103 25 M86 40 L 103 31"
      />
    </>
  ),
  // AI as a small module docked into tools the team already uses.
  build: (
    <>
      <rect {...P} x="4" y="22" width="30" height="24" />
      <rect {...P} x="45" y="22" width="30" height="24" />
      <rect {...P} x="86" y="22" width="30" height="24" />
      <path
        {...P}
        d="M10 30 H 28 M10 36 H 22 M51 30 H 69 M51 36 H 63 M92 30 H 110 M92 36 H 104"
      />
      <rect
        {...P}
        className="dwg-accent"
        x="14"
        y="12"
        width="10"
        height="10"
      />
      <rect
        {...P}
        className="dwg-accent"
        x="55"
        y="12"
        width="10"
        height="10"
      />
      <rect
        {...P}
        className="dwg-accent"
        x="96"
        y="12"
        width="10"
        height="10"
      />
    </>
  ),
  // The system runs inside the client's own boundary.
  ship: (
    <>
      <rect className="dwg-boundary" x="4" y="4" width="112" height="48" />
      <path
        {...P}
        d="M4 12 H 12 V 4 M116 12 H 108 V 4 M4 44 H 12 V 52 M116 44 H 108 V 52"
      />
      <rect {...P} x="38" y="16" width="44" height="24" />
      <path {...P} d="M44 24 H 76 M44 32 H 64" />
      <circle {...P} className="dwg-accent" cx="74" cy="32" r="3" />
    </>
  ),
  // What one deployment learned becomes the next one's starting point.
  carry: (
    <>
      <rect {...P} x="4" y="20" width="30" height="24" />
      <rect {...P} x="84" y="14" width="32" height="30" />
      <path {...P} d="M90 22 H 110 M90 29 H 104 M90 36 H 108" />
      <path
        {...P}
        className="dwg-accent"
        d="M30 18 C 44 0, 68 0, 80 14 M73 12 L 80 14 L 79 7"
      />
      <path className="dwg-dash" d="M34 32 H 84" />
    </>
  ),
}

type Stage = {
  id: keyof typeof figures
  title: string
  spec: string
  note: string
  link: { label: string } & ({ slug: string } | { to: string })
}

const stages: Array<Stage> = [
  {
    id: 'discover',
    title: 'Discover',
    spec: 'vague brief → real problem',
    note: 'Sit with the team, learn where their day actually goes, and turn a vague brief into the problem worth solving.',
    link: { label: 'Read the essay', to: '/writing/forward-deployed' },
  },
  {
    id: 'map',
    title: 'Map the states',
    spec: 'before any code',
    note: 'Draw every state the work can be in before building anything. It becomes the shared map for the engineers and the client.',
    link: { label: 'Read the essay', to: '/writing/state-machines' },
  },
  {
    id: 'build',
    title: 'Build into their tools',
    spec: 'CRM · inbox · WhatsApp',
    note: 'Put AI inside the tools people already use, so nobody has to learn a new app to get the benefit.',
    link: { label: 'See Signal', slug: 'signal' },
  },
  {
    id: 'ship',
    title: 'Ship on their infra',
    spec: 'their cloud, their rules',
    note: 'When the data is sensitive, the system runs inside the client’s own environment, with compliance designed in from day one.',
    link: { label: 'See Signal for Deals', slug: 'signal-deals' },
  },
  {
    id: 'carry',
    title: 'Carry it forward',
    spec: 'learnings → next deployment',
    note: 'Each deployment’s learnings become reusable skills, so the next client starts from sharper defaults than the last.',
    link: { label: 'See the GTM factory', slug: 'gtm-factory' },
  },
]

const linkClass =
  'mt-auto inline-block self-start pt-3 font-mono text-xs tracking-wider uppercase text-ink no-underline hover:text-accent-ink'

function StageLink({ link }: { link: Stage['link'] }) {
  if ('slug' in link) {
    return (
      <CaseStudyPreview slug={link.slug} side="left" className={linkClass}>
        {link.label} →
      </CaseStudyPreview>
    )
  }
  return (
    <Link to={link.to} className={linkClass}>
      {link.label} →
    </Link>
  )
}

export function MethodDrawing() {
  const [active, setActive] = useState(stages[0].id)
  const paused = useRef(false)
  const touched = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (paused.current || touched.current) return
      setActive((current) => {
        const i = stages.findIndex((s) => s.id === current)
        return stages[(i + 1) % stages.length].id
      })
    }, 3200)
    return () => clearInterval(id)
  }, [])

  const choose = (id: Stage['id']) => {
    touched.current = true
    setActive(id)
  }

  return (
    <figure
      className="dwg rise m-0 w-[27rem] border-2 border-ink bg-card shadow-[8px_8px_0_var(--ink)] [animation-delay:220ms]"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
        <span className="kicker !text-ink">How I deploy AI</span>
        <span className="font-mono text-[0.65rem] tracking-wider text-ink-soft uppercase">
          Dwg. 01
        </span>
      </div>

      <Tabs
        value={active}
        onValueChange={(v) => v && choose(v)}
        orientation="vertical"
      >
        <div className="dwg-sheet relative px-4 pt-5 pb-4">
          <span aria-hidden="true" className="dwg-reg dwg-reg-tl" />
          <span aria-hidden="true" className="dwg-reg dwg-reg-tr" />
          <span aria-hidden="true" className="dwg-reg dwg-reg-bl" />
          <span aria-hidden="true" className="dwg-reg dwg-reg-br" />

          {/* The spine through each stage, and the loop that carries learnings back to the start. */}
          <svg
            aria-hidden="true"
            className="dwg-spine"
            width="40"
            height="300"
            viewBox="0 0 40 300"
          >
            <path pathLength={1} d="M20 30 V 270" />
            <path
              className="dwg-loop"
              d="M7 270 H 1 V 30 H 7 M4 27 L 7 30 L 4 33"
            />
          </svg>

          <TabsList aria-label="How I deploy AI" className="dwg-list">
            {stages.map((s, i) => (
              <TabsTab
                key={s.id}
                value={s.id}
                onMouseEnter={() => choose(s.id)}
                className="dwg-stage"
                style={{ '--i': i } as CSSProperties}
              >
                <span className="dwg-num">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <svg
                  aria-hidden="true"
                  className="dwg-fig"
                  viewBox="0 0 120 56"
                >
                  {figures[s.id]}
                </svg>
                <span className="dwg-text">
                  <span className="dwg-title">{s.title}</span>
                  <span className="dwg-spec">{s.spec}</span>
                </span>
              </TabsTab>
            ))}
          </TabsList>

          <dl className="dwg-block">
            <div>
              <dt>Title</dt>
              <dd>Brief to production</dd>
            </div>
            <div>
              <dt>Drawn by</dt>
              <dd>Prem Shah</dd>
            </div>
          </dl>
        </div>

        <div className="dwg-panels border-t-2 border-ink">
          <div aria-hidden="true" className="dwg-sizer">
            {stages.map((s) => (
              <div key={s.id} className="flex flex-col px-5 py-4">
                <p className="kicker m-0">{s.title}</p>
                <p className="m-0 mt-2 text-sm leading-relaxed">{s.note}</p>
                <span className="mt-auto inline-block self-start pt-3 font-mono text-xs uppercase">
                  {s.link.label} →
                </span>
              </div>
            ))}
          </div>
          {stages.map((s) => (
            <TabsPanel
              key={s.id}
              value={s.id}
              className="flex flex-col px-5 py-4"
            >
              <p className="kicker m-0 !text-ink">{s.title}</p>
              <p className="m-0 mt-2 text-sm leading-relaxed text-ink-soft">
                {s.note}
              </p>
              <StageLink link={s.link} />
            </TabsPanel>
          ))}
        </div>
      </Tabs>
    </figure>
  )
}
