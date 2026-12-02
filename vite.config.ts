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
  ['/work/portfolio-monitoring-platform', '/work/portfolio-monitoring'],
  ['/work/conversational-voice-research', '/work/voice-agent'],
  ['/work/realtime-web-translation-sdk', '/work/translation-sdk'],
  ['/writing/the-model-is-not-the-hard-part', '/writing/state-machines'],
  ['/writing/forward-deployed-engineering', '/writing/forward-deployed'],
  ['/writing/mcp-is-the-new-internal-dashboard', '/writing/mcp-dashboards'],
  ['/writing/cheap-voice-is-expensive', '/writing/cheap-voice'],
  ['/writing/the-email-it-doesnt-send', '/writing/guardrails'],
  ['/writing/a-demo-for-every-prospect', '/writing/personalised-demos'],
]

const redirects = Object.fromEntries(
  movedPages.flatMap(([from, to]) => [
    [from, { redirect: { to, status: 301 as const } }],
    [`${from}.md`, { redirect: { to: `${to}.md`, status: 301 as const } }],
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
