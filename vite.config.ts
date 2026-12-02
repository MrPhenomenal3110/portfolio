import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import tsconfigPaths from 'vite-tsconfig-paths'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'
import mdx from '@mdx-js/rollup'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import remarkGfm from 'remark-gfm'
import remarkReadingTime from './remark-reading-time'

// Old, longer URLs that search engines may have indexed; each redirects permanently to its new home.
const movedPages: Array<[string, string]> = [
  ['/work/ai-gtm-outreach-platform', '/work/signal'],
  ['/work/signal-for-deals', '/work/signal-deals'],
  ['/work/outreach-platform-factory', '/work/gtm-factory'],
  ['/work/executive-mcp-server', '/work/exec-mcp'],
  ['/work/portfolio-monitoring-platform', '/work'],
  ['/work/portfolio-monitoring', '/work'],
  ['/work/conversational-voice-research', '/work/voice-agent'],
  ['/work/realtime-web-translation-sdk', '/about'],
  ['/work/translation-sdk', '/about'],
  ['/writing/the-model-is-not-the-hard-part', '/writing/state-machines'],
  ['/writing/forward-deployed-engineering', '/writing/forward-deployed'],
  ['/writing/mcp-is-the-new-internal-dashboard', '/work/exec-mcp'],
  ['/writing/mcp-dashboards', '/work/exec-mcp'],
  ['/writing/cheap-voice-is-expensive', '/work/voice-agent'],
  ['/writing/cheap-voice', '/work/voice-agent'],
  ['/writing/the-email-it-doesnt-send', '/work/signal-deals'],
  ['/writing/guardrails', '/work/signal-deals'],
  ['/writing/a-demo-for-every-prospect', '/work/gtm-factory'],
  ['/writing/personalised-demos', '/work/gtm-factory'],
]

const redirects = Object.fromEntries(
  movedPages.flatMap(([from, to]) => [
    [from, { redirect: { to, status: 301 as const } }],
    [
      `${from}.md`,
      // /work has no Markdown copy; llms.txt is its Markdown index.
      {
        redirect: {
          to: to === '/work' ? '/llms.txt' : `${to}.md`,
          status: 301 as const,
        },
      },
    ],
  ]),
)

const config = defineConfig({
  plugins: [
    devtools(),
    nitro({
      rollupConfig: { external: [/^@sentry\//] },
      routeRules: redirects,
    }),
    tsconfigPaths({ projects: ['./tsconfig.json'] }),
    tailwindcss(),
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [
          remarkFrontmatter,
          remarkReadingTime,
          remarkMdxFrontmatter,
          remarkGfm,
        ],
      }),
    },
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        failOnError: true,
        filter: (page) =>
          !/\.(txt|md|xml)$/.test(page.path) && !page.path.includes('#'),
      },
    }),
    viteReact({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
  ],
})

export default config
