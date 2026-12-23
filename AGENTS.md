# Working in this repo

## Every feature goes through a pull request

- Never commit or push directly to `main`.
- Before changing code, create a branch from the latest `main`, one per feature or fix (for example `feature/login-page`).
- Commit only to that branch, push it, and open a pull request into `main`.
- Keep each pull request to one feature. Say what changed and how it was tested.
- Do not merge a pull request until the user approves it.

The only exception is the repo's first commit, because a pull request needs an existing `main` to merge into.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
