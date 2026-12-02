import { createFileRoute } from '@tanstack/react-router'
import { WorkCard } from '#/components/cards'
import { listWork } from '#/lib/content'
import { seo } from '#/lib/seo'
import { breadcrumbs, jsonLd } from '#/lib/structured-data'

export const Route = createFileRoute('/work/')({
  head: () => ({
    ...seo({
      title: 'Work',
      description:
        'Case studies by Prem Shah: production AI systems for GTM, private equity deal origination, executive pipeline visibility and voice agents.',
      path: '/work',
    }),
    scripts: [
      jsonLd(
        breadcrumbs([
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
        ]),
      ),
    ],
  }),
  component: WorkIndex,
})

function WorkIndex() {
  const work = listWork()
  return (
    <section className="wrap py-20">
      <p className="kicker">Work · {work.length} projects</p>
      <h1 className="display mt-4 text-[clamp(3.5rem,12vw,10rem)]">
        The <span className="serif-accent text-accent">work</span>.
      </h1>
      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-soft">
        Production AI systems, built inside the way real teams already work.
      </p>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {work.map((w, i) => {
          // Signal is the flagship, so it gets the full row.
          const flagship = w.slug === 'signal'
          return (
            <div
              key={w.slug}
              className={flagship ? 'md:col-span-2' : undefined}
            >
              <WorkCard work={w} index={i} size={flagship ? 'lg' : 'md'} />
            </div>
          )
        })}
      </div>
    </section>
  )
}
