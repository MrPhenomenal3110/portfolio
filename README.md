# prem.shah

Personal site of Prem Shah, Forward Deployed Engineer: case studies, writing and an about page.

Built with TanStack Start, React 19, Tailwind CSS v4 and [ui-sdk](https://ui-sdk.dev). Case studies and posts are MDX files.

## Develop

```bash
bun install
bun run dev        # http://localhost:3000
```

## Build

```bash
SITE_URL=https://your-domain.com bun run build
```

`SITE_URL` makes the agent files use absolute links and adds a `sitemap.xml`.

## Content

- Case studies: `src/content/work/*.mdx`
- Writing: `src/content/writing/*.mdx`
- Profile, experience, skills and certifications: `src/lib/profile.ts`

See `AGENTS.md` for the frontmatter fields.

## For AI agents

Every build generates `/llms.txt`, `/llms-full.txt` and a Markdown copy of each page from the content above (`scripts/build-agent-files.ts`).

## Checks

```bash
npx tsc --noEmit
npx eslint src scripts
npx vitest run
```
