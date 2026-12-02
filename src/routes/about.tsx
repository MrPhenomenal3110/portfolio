import { createFileRoute } from '@tanstack/react-router'
import { Button } from '@ui-sdk/react/button'
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from '@ui-sdk/react/timeline'
import { Tooltip, TooltipContent, TooltipTrigger } from '@ui-sdk/react/tooltip'
import { ArrowUpRight } from 'lucide-react'
import { CopyEmail } from '#/components/CopyEmail'
import type { CompanyId } from '#/lib/site'
import { certifications, experience, skills } from '#/lib/profile'
import { seo } from '#/lib/seo'
import { jsonLd, profilePage } from '#/lib/structured-data'
import { formatMonth } from '#/lib/content'
import { AnthropicIcon } from '#/components/AnthropicIcon'
import { companies, site } from '#/lib/site'

export const Route = createFileRoute('/about')({
  head: () => {
    const base = seo({
      title: 'About',
      description:
        'Prem Shah, Forward Deployed Engineer at AiStudio. I build AI tools that fit how teams already work: GTM engines, MCP servers and voice agents.',
      path: '/about',
      type: 'profile',
    })
    return {
      ...base,
      links: [
        ...base.links,
        { rel: 'alternate', type: 'text/markdown', href: '/about.md' },
      ],
      scripts: [jsonLd(profilePage())],
    }
  },
  component: About,
})

const previous: Array<CompanyId> = ['scaler', 'bot9', 'bhashini']

function About() {
  return (
    <>
      <section className="grain border-b-2 border-ink">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="kicker">About</p>
            <h1 className="display mt-4 text-[clamp(3.5rem,11vw,9rem)]">
              Hi, I’m <span className="serif-accent text-accent">Prem</span>.
            </h1>
          </div>
          <p className="m-0 text-xl leading-relaxed">
            I’m a forward deployed engineer. I sit with operators, turn a vague
            brief into the real problem, and ship AI into the tools they already
            use, on their own infrastructure when their data needs it.
          </p>
        </div>
      </section>

      <section className="wrap grid gap-16 py-20 lg:grid-cols-[1fr_1.5fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border-2 border-ink bg-card">
            <div className="space-y-4 p-6 sm:p-8">
              <h2 className="kicker m-0">What I build</h2>
              <p className="m-0 text-lg leading-relaxed">
                Production AI that takes the slow, manual work off a team’s
                plate, built around how they already work, wherever the problem
                lives. So far that has meant sales, private equity deals,
                executive reporting and voice research. The domain changes; the
                method doesn’t.
              </p>
              <h2 className="kicker m-0 pt-2">What I care about</h2>
              <p className="m-0 text-lg leading-relaxed">
                The unglamorous parts that decide whether AI gets adopted:
                mapping the states, fitting into existing tools, guardrails and
                data compliance. And carrying what each deployment teaches us
                into the next one.
              </p>
            </div>

            <div className="border-t-2 border-ink p-6 sm:p-8">
              <h2 className="kicker m-0">Currently</h2>
              <a
                href={companies.aistudio.url}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 flex items-center gap-4 no-underline"
              >
                <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border-2 border-ink bg-white p-1.5">
                  <img
                    src={companies.aistudio.logo}
                    alt={`${companies.aistudio.name} logo`}
                    className="size-full min-h-0 object-contain"
                  />
                </span>
                <span>
                  <span className="display flex items-center gap-1.5 text-2xl group-hover:text-accent-ink">
                    {companies.aistudio.name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 shrink-0"
                    />
                  </span>
                  <span className="text-sm text-ink-soft">{site.role}</span>
                </span>
              </a>

              <h2 className="kicker m-0 mt-8">Previously</h2>
              <ul className="mt-4 flex list-none flex-wrap gap-3 p-0">
                {previous.map((id) => (
                  <li key={id}>
                    <Tooltip type="label">
                      <TooltipTrigger
                        render={
                          <a
                            href={companies[id].url}
                            target="_blank"
                            rel="noreferrer"
                            className="block size-12 rounded-lg border-0 bg-transparent p-0 hover:bg-transparent"
                            data-cursor="dot"
                          />
                        }
                      >
                        <span className="lift-face lift-face-sm flex size-12 items-center justify-center overflow-hidden rounded-lg border-2 border-ink bg-white p-1.5">
                          <img
                            src={companies[id].logo}
                            alt={`${companies[id].name} logo`}
                            className="size-full min-h-0 object-contain"
                          />
                        </span>
                      </TooltipTrigger>
                      <TooltipContent sideOffset={8}>
                        {companies[id].name}
                      </TooltipContent>
                    </Tooltip>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t-2 border-ink p-6 sm:p-8">
              <h2 className="kicker m-0 flex items-center gap-2">
                <AnthropicIcon
                  aria-hidden="true"
                  className="size-3.5 text-ink"
                />
                Anthropic certifications
              </h2>
              <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
                {certifications.map((c) => {
                  const label = (
                    <>
                      <span className="flex items-center gap-1 font-medium">
                        {c.name}
                        {c.url && (
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-3.5 shrink-0 text-ink-soft"
                          />
                        )}
                      </span>
                      <span className="shrink-0 font-mono text-[0.7rem] tracking-wider text-ink-soft uppercase">
                        {formatMonth(c.date)}
                      </span>
                    </>
                  )
                  return (
                    <li key={c.name}>
                      {c.url ? (
                        <a
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="thin"
                          className="group flex items-baseline justify-between gap-3 text-sm no-underline hover:text-accent-ink"
                        >
                          {label}
                        </a>
                      ) : (
                        <span className="flex items-baseline justify-between gap-3 text-sm">
                          {label}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 border-t-2 border-ink p-6 sm:p-8">
              <CopyEmail className="btn btn-solid" />
              <Button
                className="btn btn-ghost"
                render={
                  <a
                    href={site.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                  />
                }
              >
                <span className="btn-face">
                  LinkedIn{' '}
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </span>
              </Button>
            </div>
          </div>
        </aside>

        <div>
          <h2 className="kicker m-0">Experience</h2>
          <Timeline aria-label="Experience" className="experience mt-6">
            {experience.map((e) => (
              <TimelineItem key={e.org} id={`experience-${e.company}`}>
                <TimelineMarker>
                  <img
                    src={companies[e.company].logo}
                    alt={`${companies[e.company].name} logo`}
                    className="size-full min-h-0 object-contain"
                  />
                </TimelineMarker>
                <TimelineConnector />
                <TimelineTitle className="display text-3xl">
                  {e.role}{' '}
                  <a
                    href={companies[e.company].url}
                    target="_blank"
                    rel="noreferrer"
                    className="serif-accent text-accent-ink link-underline"
                  >
                    @ {e.org}
                  </a>
                </TimelineTitle>
                <TimelineTime dateTime={e.dateTime} className="kicker">
                  {e.time}
                </TimelineTime>
                <TimelineDescription>
                  <ul className="mt-3 list-none space-y-2 p-0 text-ink-soft">
                    {e.points.map((p) => (
                      <li
                        key={p}
                        className="relative pl-5 before:absolute before:left-0 before:text-accent before:content-['→']"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </TimelineDescription>
              </TimelineItem>
            ))}
          </Timeline>
        </div>
      </section>

      <section className="border-y-2 border-ink bg-card">
        <div className="wrap py-16">
          <h2 className="kicker m-0">Toolbox</h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="display m-0 text-2xl">{s.group}</h3>
                <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                  {s.items.map((i) => (
                    <li
                      key={i}
                      className="border-2 border-ink px-2.5 py-1 font-mono text-xs"
                    >
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
