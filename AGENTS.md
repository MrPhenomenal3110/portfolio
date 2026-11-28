# Agent notes

## ui-sdk

Before using ui-sdk, follow the `ui-sdk` skill if it's installed, and read
`node_modules/@ui-sdk/react/docs/llms.txt`.

To build a new component, also search `node_modules/@ui-sdk/react/docs/core.md`
by heading, and read `rendering.md` next to it.

## Content

- Case studies: `src/content/work/*.mdx`. Frontmatter: `title, summary, client, role, period (quoted), stack[], metrics[{value,label}], order, featured, tone (accent|lime|ink)`.
- Writing: `src/content/writing/*.mdx`. Frontmatter: `title, summary, date (YYYY-MM-DD), kind (essay|opinion|note), tags[]`.
- Optional `description` (50–160 characters) is the search/meta description; without it the `summary` is used, so add one whenever the summary is longer than 160 characters.
- The filename is the URL slug. Reading time is added at build time by `remark-reading-time.ts`.
- Client work is under NDA: never name clients, portfolio companies or prospects.
