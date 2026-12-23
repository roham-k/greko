# greko

News by market sector, in one place. Built with Next.js and TypeScript.

```bash
npm install
npm run dev        # http://localhost:3000
npm test
npm run typecheck
npm run build
```

- `/` is the homepage. The design, the font and the calendar sources are described in `docs/homepage-design.md`.
- `/news` shows all news, `/news/<sector>` shows one sector.
- Sectors and their RSS feeds are in `lib/sectors.ts`. Feeds are cached for 10 minutes and need no API key.
- The wordmark and the marks in the sidebar are in `lib/marks.ts`. Brand colors are at the top of `app/globals.css`.

Changes go through pull requests. See `AGENTS.md`.
