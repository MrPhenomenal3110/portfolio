import { Link } from '@tanstack/react-router'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@ui-sdk/react/hover-card'
import { ArrowRight, Mail, PenLine, Target } from 'lucide-react'

const slug = 'ai-gtm-outreach-platform'

const features = [
  { icon: Target, text: 'Ranks every lead with an ICP score' },
  { icon: PenLine, text: 'Drafts emails, LinkedIn messages & call prep' },
  { icon: Mail, text: 'Two-way Outlook + CRM sync' },
]

const metrics = [
  { value: '10×', label: 'accounts per rep' },
  { value: '6×', label: 'qualified leads' },
  { value: '132', label: 'leads in 12 weeks' },
]

export function SignalPreview() {
  return (
    <HoverCard delay={250} closeDelay={200}>
      <HoverCardTrigger
        render={<Link to="/work/$slug" params={{ slug }} />}
        className="link-underline font-semibold"
      >
        Signal
      </HoverCardTrigger>
      <HoverCardContent
        sideOffset={14}
        collisionPadding={16}
        className="w-[min(24rem,calc(100vw-2rem))] preview-card max-w-none overflow-hidden border-2 border-edge bg-card p-0 text-ink"
      >
        <div className="bg-accent px-5 pt-4 pb-5 text-[#111110]">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.7rem] tracking-wider uppercase">
              AI sales system
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-[#111110] px-2.5 py-1 font-mono text-[0.65rem] tracking-wider text-[#f3efe6] uppercase">
              <span className="size-1.5 animate-pulse rounded-full bg-lime" />
              Live · 5+ companies
            </span>
          </div>
          <p className="display m-0 mt-3 text-5xl">Signal</p>
        </div>

        <ul className="m-0 list-none space-y-2.5 px-5 pt-5 pb-4">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm">
              <span className="grid size-7 shrink-0 place-items-center border-2 border-edge">
                <Icon aria-hidden="true" className="size-3.5" />
              </span>
              {text}
            </li>
          ))}
        </ul>

        <dl className="m-0 grid grid-cols-3 border-t-2 border-edge">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="flex flex-col border-edge px-4 py-3 [&:not(:last-child)]:border-r-2"
            >
              <dt className="order-2 text-[0.7rem] leading-tight text-ink-soft">
                {m.label}
              </dt>
              <dd className="display order-1 m-0 text-3xl text-accent-ink">
                {m.value}
              </dd>
            </div>
          ))}
        </dl>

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
