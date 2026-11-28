import { createFileRoute } from '@tanstack/react-router'
import { WorkCard } from '#/components/cards'
import { listWork } from '#/lib/content'
import { site } from '#/lib/site'

export const Route = createFileRoute('/work/')({
  head: () => ({ meta: [{ title: `Work · ${site.name}` }] }),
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
        Production AI systems, full-stack products and developer tooling.
      </p>
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {work.map((w, i) => (
          <WorkCard key={w.slug} work={w} index={i} />
        ))}
      </div>
    </section>
  )
}
