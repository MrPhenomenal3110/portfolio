import {
  HeadContent,
  Scripts,
  createRootRoute,
  Link,
} from '@tanstack/react-router'
import {
  Toast,
  ToastDescription,
  ToastRegion,
  ToastTitle,
} from '@ui-sdk/react/toast'
import { AgentBridge } from '#/components/AgentBridge'
import { ConsoleHello } from '#/components/ConsoleHello'
import { CursorFollower } from '#/components/CursorFollower'
import { Footer } from '#/components/Footer'
import { Header } from '#/components/Header'
import { RouteProgress } from '#/components/RouteProgress'
import { jsonLd, person, website } from '#/lib/structured-data'

import appCss from '../styles.css?url'

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theme');var m=(s==='light'||s==='dark')?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var r=document.documentElement;r.classList.add(m);r.style.colorScheme=m;}catch(e){}})();`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#111110' },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Geist:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '192x192',
        href: '/logo192.png',
      },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/manifest.json' },
      {
        rel: 'alternate',
        type: 'text/plain',
        href: '/llms.txt',
        title: 'llms.txt',
      },
    ],
    scripts: [jsonLd({ '@graph': [person, website] })],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-lime focus:px-4 focus:py-2 focus:text-[#111110]"
        >
          Skip to content
        </a>
        <RouteProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ToastRegion>
          {() => (
            <Toast>
              <ToastTitle />
              <ToastDescription />
            </Toast>
          )}
        </ToastRegion>
        <AgentBridge />
        <CursorFollower />
        <ConsoleHello />
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <section className="wrap py-32">
      <p className="kicker">404 · Unmapped state</p>
      <h1 className="display mt-4 max-w-4xl text-[clamp(3rem,9vw,7.5rem)]">
        This page is in a state I{' '}
        <span className="serif-accent text-accent">didn’t map</span>.
      </h1>
      <p className="mt-8 max-w-xl text-xl leading-relaxed text-ink-soft">
        Every state should have a next step. I{' '}
        <Link
          to="/writing/$slug"
          params={{ slug: 'state-machines' }}
          className="link-underline"
        >
          wrote a whole essay about it
        </Link>
        . Here are yours:
      </p>
      <pre className="mt-6 inline-block border-2 border-ink bg-card px-4 py-3 font-mono text-sm">
        {`current_state: "unknown"\nnext: home | work | writing`}
      </pre>
      <div className="mt-8 flex flex-wrap gap-6 font-mono text-sm uppercase">
        <Link to="/" className="link-underline">
          ← Home
        </Link>
        <Link to="/work" className="link-underline">
          Work
        </Link>
        <Link to="/writing" className="link-underline">
          Writing
        </Link>
      </div>
    </section>
  )
}
