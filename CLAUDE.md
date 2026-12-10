# JobBoard

A CRM for a job search built around a weighted pipeline. Vite + React + TypeScript + Tailwind on GitHub Pages. All data lives in the browser (IndexedDB via Dexie); nothing is uploaded and there are no accounts.

A user's whole job search lives in their browser. A bad migration loses it with no server copy, so any change to stored data needs a test that upgrades old data.

## This repo's instruments

- `npm test`: vitest. `npm run build`: type-check and production build. CI runs `npm ci`, build, then test.
- A browser run (`npm run dev`, port 5173, also in `.claude/launch.json`) for any UI change, including the tour on a fresh workspace.
- For Dexie schema changes: a test that opens a database at the old version and upgrades it.

## Primary sources (start here, not from summaries)

- The Dexie schema and an exported workspace, not screenshots or the README's description.
- The stage weights in Settings, which drive the expected-offers number. Recompute it by hand for one small example before trusting a change.

## Outside judge

Tests and the build, then the page itself in a browser. After a merge, fetch the live page and check for a string from this change.

## Working rules

- Open a PR when a branch is ready. Never merge unasked: a merge to `main` deploys to the public site.
- The working protocol and `/deepen <request>` come from the owner's `ambitious` Claude Code plugin, which loads at session start on the owner's computer. This repo no longer keeps its own copy, so cloud sessions run without it.
