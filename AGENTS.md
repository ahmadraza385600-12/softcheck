<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project rules

1. Only do the task I ask in the current message. Nothing extra.
2. Never modify, rename, move or delete any file or code that was already completed and working, unless I clearly ask for that exact change.
3. If a new task needs a change in existing code, stop and tell me which file and why, and wait for my approval before changing it.
4. Before every task, briefly tell me which files you will create or edit.
5. After every task, list the files you changed and confirm the project still runs without errors.
6. If you find a bug or improvement outside the current task, only tell me about it. Do not fix it on your own.
7. Do not install new packages without asking me first.
