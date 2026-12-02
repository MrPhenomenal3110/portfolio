import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { CaseLink } from '#/components/CaseStudyPreview'
import { MdxLink } from '#/components/MdxLink'
import { WritingRow } from '#/components/cards'
import { getWork, listWork, relatedWriting } from '#/lib/content'
import { absolute, ogImage, seo } from '#/lib/seo'
import { authorRef, breadcrumbs, jsonLd } from '#/lib/structured-data'

export const Route = createFileRoute('/work/$slug')({
  loader: ({ params }) => {
    const meta = listWork().find((w) => w.slug === params.slug)
    if (!meta) throw notFound()
    return meta
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const path = `/work/${loaderData.slug}`
    const base = seo({
      title: loaderData.title,
      description: loaderData.description ?? loaderData.summary,
      path,
      type: 'article',
    })
    return {
      ...base,
      links: [
        ...base.links,
        { rel: 'alternate', type: 'text/markdown', href: `${path}.md` },
      ],
      scripts: [
        jsonLd({
          '@type': 'CreativeWork',
          name: loaderData.title,
          headline: loaderData.title,
          description: loaderData.summary,
          url: absolute(path),
          image: ogImage,
          creator: authorRef,
          author: authorRef,
          keywords: loaderData.stack.join(', '),
          genre: 'Case study',
        }),
        jsonLd(
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: loaderData.title, path },
          ]),
        ),
      ],
    }
  },
  component: CaseStudy,
})

function CaseStudy() {
  const meta = Route.useLoaderData()
  const Body = getWork(meta.slug)!.Component
  const related = relatedWriting(meta.slug)
  const all = listWork()
  const next =
    all[(all.findIndex((w) => w.slug === meta.slug) + 1) % all.length]

  return (
    <article>
      <header className="grain border-b-2 border-ink">
        <div className="wrap py-16 sm:py-20">
          <Link
            to="/work"
            className="kicker inline-flex items-center gap-2 no-underline hover:text-ink"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" /> All work
          </Link>
          <p className="kicker mt-10">{meta.client}</p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(2.75rem,7vw,6rem)]">
            {meta.title}
          </h1>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed text-ink-soft sm:text-2xl">
            {meta.summary}
          </p>
          <dl className="mt-12 grid gap-6 border-t-2 border-ink pt-6 sm:grid-cols-3">
            <div>
              <dt className="kicker">Role</dt>
              <dd className="m-0 mt-2 font-medium">{meta.role}</dd>
            </div>
            <div>
              <dt className="kicker">When</dt>
              <dd className="m-0 mt-2 font-medium">{meta.period}</dd>
            </div>
            <div>
              <dt className="kicker">Stack</dt>
              <dd className="m-0 mt-2 flex flex-wrap gap-1.5">
                {meta.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-ink px-2 py-0.5 font-mono text-xs"
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </header>

      {meta.metrics && meta.metrics.length > 0 && (
        <dl className="border-b-2 border-ink bg-accent text-[#111110]">
          <div className="wrap grid gap-8 py-10 sm:grid-cols-3 sm:divide-x-2 sm:divide-[#111110]/15">
            {meta.metrics.map((m) => (
              <div
                key={m.label}
                className="flex flex-col items-center px-4 text-center"
              >
                <dt className="order-2 mt-2 text-sm">{m.label}</dt>
                <dd className="display order-1 m-0 text-[clamp(2.5rem,5vw,4rem)]">
                  {m.value}
                </dd>
              </div>
            ))}
          </div>
        </dl>
      )}

      <div className="wrap py-16">
        <div className="prose prose-ps mx-auto max-w-3xl">
          <Body components={{ CaseLink, a: MdxLink }} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="wrap pb-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="kicker m-0">Related writing</h2>
            <div className="mt-4 border-t-2 border-ink">
              {related.map((post) => (
                <WritingRow key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>
      )}

      {next.slug !== meta.slug && (
        <Link
          to="/work/$slug"
          params={{ slug: next.slug }}
          className="group block border-y-2 border-ink no-underline transition hover:bg-lime hover:text-[#111110]"
        >
          <div className="wrap py-12">
            <p className="kicker group-hover:text-[#111110]">
              Next case study →
            </p>
            <p className="display mt-3 text-[clamp(2rem,5vw,4rem)]">
              {next.title}
            </p>
          </div>
        </Link>
      )}
    </article>
  )
}
