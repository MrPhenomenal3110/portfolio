import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { CaseLink } from '#/components/CaseStudyPreview'
import { MdxLink } from '#/components/MdxLink'
import { formatDate, getWriting, kindLabel, listWriting } from '#/lib/content'
import { absolute, ogImage, seo } from '#/lib/seo'
import { authorRef, breadcrumbs, jsonLd } from '#/lib/structured-data'

export const Route = createFileRoute('/writing/$slug')({
  loader: ({ params }) => {
    const meta = listWriting().find((p) => p.slug === params.slug)
    if (!meta) throw notFound()
    return meta
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const path = `/writing/${loaderData.slug}`
    const base = seo({
      title: loaderData.title,
      description: loaderData.description ?? loaderData.summary,
      path,
      type: 'article',
      publishedTime: loaderData.date,
    })
    return {
      ...base,
      links: [
        ...base.links,
        { rel: 'alternate', type: 'text/markdown', href: `${path}.md` },
      ],
      scripts: [
        jsonLd({
          '@type': 'BlogPosting',
          headline: loaderData.title,
          description: loaderData.summary,
          url: absolute(path),
          mainEntityOfPage: absolute(path),
          image: ogImage,
          datePublished: loaderData.date,
          dateModified: loaderData.date,
          author: authorRef,
          publisher: authorRef,
          keywords: loaderData.tags.join(', '),
          articleSection: loaderData.kind,
          inLanguage: 'en',
        }),
        jsonLd(
          breadcrumbs([
            { name: 'Home', path: '/' },
            { name: 'Writing', path: '/writing' },
            { name: loaderData.title, path },
          ]),
        ),
      ],
    }
  },
  component: Post,
})

function Post() {
  const meta = Route.useLoaderData()
  const Body = getWriting(meta.slug)!.Component

  return (
    <article className="wrap py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/writing"
          className="kicker inline-flex items-center gap-2 no-underline hover:text-ink"
        >
          <ArrowLeft aria-hidden="true" className="size-3.5" /> All writing
        </Link>
        <p className="kicker mt-10 flex flex-wrap gap-x-3">
          <span className="bg-lime px-1.5 text-[#111110]">
            {kindLabel[meta.kind]}
          </span>
          <time dateTime={meta.date}>{formatDate(meta.date)}</time>
          <span>· {meta.readingMinutes} min read</span>
        </p>
        <h1 className="display mt-6 text-[clamp(2.75rem,7vw,5.5rem)]">
          {meta.title}
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-ink-soft sm:text-2xl">
          {meta.summary}
        </p>
        <hr className="my-12 border-0 border-t-2 border-ink" />
        <div className="prose prose-ps max-w-none">
          <Body components={{ CaseLink, a: MdxLink }} />
        </div>
        <ul
          className="mt-14 flex list-none flex-wrap gap-2 p-0"
          aria-label="Tags"
        >
          {meta.tags.map((t) => (
            <li
              key={t}
              className="border border-ink px-2 py-0.5 font-mono text-xs"
            >
              #{t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
