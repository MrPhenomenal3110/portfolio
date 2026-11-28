import { Button } from '@ui-sdk/react/button'
import { ArrowUpRight } from 'lucide-react'
import { site } from '#/lib/site'
import { CopyEmail } from './CopyEmail'

export function Footer() {
  return (
    <footer className="mt-32 bg-ink text-paper">
      <div className="wrap py-20">
        <p className="kicker !text-paper/70">Have a gnarly problem?</p>
        <h2 className="display mt-4 max-w-4xl text-[clamp(3rem,9vw,7.5rem)]">
          Let’s build the{' '}
          <span className="serif-accent text-accent">boring</span> parts that
          make AI work.
        </h2>
        <div className="mt-10 flex flex-wrap gap-3 [--ink:var(--paper)]">
          <Button
            className="btn btn-solid"
            render={<a href={`mailto:${site.email}`} />}
          >
            <span className="btn-face">
              Email me <ArrowUpRight aria-hidden="true" className="size-4" />
            </span>
          </Button>
          <CopyEmail />
        </div>
        <div className="mt-20 flex flex-col gap-4 border-t border-paper/20 pt-6 font-mono text-xs tracking-wide text-paper/70 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex gap-6">
            <a
              className="text-paper/70 no-underline hover:text-accent"
              href={site.links.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              className="text-paper/70 no-underline hover:text-accent"
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a
              className="text-paper/70 no-underline hover:text-accent"
              href="/llms.txt"
            >
              For AI agents ↗
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
