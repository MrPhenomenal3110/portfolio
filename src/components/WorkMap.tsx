import { useEffect, useRef, useState } from 'react'
import type { ComponentType, SVGProps } from 'react'
import {
  Database,
  FileSpreadsheet,
  Mail,
  MessageCircle,
  Mic,
} from 'lucide-react'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import { AnthropicIcon } from './AnthropicIcon'
import { CaseStudyPreview } from './CaseStudyPreview'

type Node = {
  id: string
  tool: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
  built: string
  slug: string
}

const nodes: Array<Node> = [
  {
    id: 'crm',
    tool: 'CRM',
    icon: Database,
    built:
      'Lead scoring and two-way CRM sync, so reps start each day on the best accounts.',
    slug: 'ai-gtm-outreach-platform',
  },
  {
    id: 'inbox',
    tool: 'Inbox',
    icon: Mail,
    built:
      'AI drafts in the rep’s own Outlook, plus reply analysis that spots interest and bounces.',
    slug: 'ai-gtm-outreach-platform',
  },
  {
    id: 'whatsapp',
    tool: 'WhatsApp',
    icon: MessageCircle,
    built:
      'An AI that interviews reps after each meeting by voice note and writes the CRM notes.',
    slug: 'ai-gtm-outreach-platform',
  },
  {
    id: 'claude',
    tool: 'Claude',
    icon: AnthropicIcon,
    built:
      'Claude Code skills that turn a prospect’s name into a sourced list, a branded demo and a narrated video in 3–4 hours.',
    slug: 'outreach-platform-factory',
  },
  {
    id: 'voice',
    tool: 'Voice',
    icon: Mic,
    built:
      'A voice agent that runs survey interviews, after testing four voice stacks head to head.',
    slug: 'conversational-voice-research',
  },
  {
    id: 'deals',
    tool: 'Deal lists',
    icon: FileSpreadsheet,
    built:
      'Thesis spreadsheets turned into ranked deal pipelines for a PE firm, live in 4 days.',
    slug: 'signal-for-deals',
  },
]

const radius = 38
const lineEnd = radius - 16

function position(index: number, r = radius) {
  const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2
  return { x: 50 + r * Math.cos(angle), y: 50 + r * Math.sin(angle) }
}

export function WorkMap() {
  const [active, setActive] = useState(nodes[0].id)
  const paused = useRef(false)
  const touched = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (paused.current || touched.current) return
      setActive((current) => {
        const i = nodes.findIndex((n) => n.id === current)
        return nodes[(i + 1) % nodes.length].id
      })
    }, 2800)
    return () => clearInterval(id)
  }, [])

  const choose = (id: string) => {
    touched.current = true
    setActive(id)
  }

  return (
    <figure
      className="workmap rise m-0 w-[26rem] border-2 border-ink bg-card shadow-[8px_8px_0_var(--ink)] [animation-delay:220ms]"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      <div className="flex items-center justify-between border-b-2 border-ink px-5 py-3">
        <span className="kicker !text-ink">Where I’ve put AI to work</span>
        <span className="size-2 animate-pulse rounded-full bg-accent" />
      </div>

      <Tabs
        value={active}
        onValueChange={(v) => v && choose(v)}
        className="workmap-tabs"
      >
        <div className="px-6 pt-7 pb-9">
          <div className="relative mx-auto aspect-square w-full max-w-[20rem]">
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="absolute inset-0 size-full"
            >
              <circle
                cx="50"
                cy="50"
                r={radius}
                fill="none"
                stroke="var(--line)"
                strokeWidth="0.4"
                strokeDasharray="1 1.5"
              />
              {nodes.map((n, i) => {
                const { x, y } = position(i, lineEnd)
                return (
                  <line
                    key={n.id}
                    x1="50"
                    y1="50"
                    x2={x}
                    y2={y}
                    data-active={active === n.id ? '' : undefined}
                    className="workmap-line"
                  />
                )
              })}
            </svg>

            <div className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-full border-2 border-ink bg-accent text-[#111110]">
              <span className="display text-3xl">AI</span>
            </div>

            <TabsList
              aria-label="Tools I’ve built AI into"
              className="absolute inset-0"
            >
              {nodes.map((n, i) => {
                const { x, y } = position(i)
                const Icon = n.icon
                return (
                  <TabsTab
                    key={n.id}
                    value={n.id}
                    onMouseEnter={() => choose(n.id)}
                    className="workmap-node"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                    <span className="workmap-label">{n.tool}</span>
                  </TabsTab>
                )
              })}
            </TabsList>
          </div>
        </div>

        <div className="workmap-panels border-t-2 border-ink">
          <div aria-hidden="true" className="workmap-sizer">
            {nodes.map((n) => (
              <div key={n.id} className="flex flex-col px-5 py-4">
                <p className="kicker m-0">{n.tool}</p>
                <p className="m-0 mt-2 text-sm leading-relaxed">{n.built}</p>
                <span className="mt-auto inline-block self-start pt-3 font-mono text-xs uppercase">
                  See the case study →
                </span>
              </div>
            ))}
          </div>
          {nodes.map((n) => (
            <TabsPanel
              key={n.id}
              value={n.id}
              className="flex flex-col px-5 py-4"
            >
              <p className="kicker m-0 !text-ink">{n.tool}</p>
              <p className="m-0 mt-2 text-sm leading-relaxed text-ink-soft">
                {n.built}
              </p>
              <CaseStudyPreview
                slug={n.slug}
                side="left"
                className="mt-auto inline-block self-start pt-3 font-mono text-xs tracking-wider uppercase text-ink no-underline hover:text-accent-ink"
              >
                See the case study →
              </CaseStudyPreview>
            </TabsPanel>
          ))}
        </div>
      </Tabs>
    </figure>
  )
}
