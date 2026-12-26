# Working on o10n.design

This is Oğuzhan Özcan’s portfolio. Preserve the writing voice and interactive project demonstrations when making technical changes.

## Portfolio identity

- Use **Design Engineer** as Oğuzhan’s sole public title, including in metadata. Reserve “Senior Product Designer” and “Product Designer” as his job titles for the CV/résumé page.
- The preferred introduction opens with “I'm curious about how things work.” Follow the path from product design into software engineering. Leave physics out of this introduction.
- Emphasize hands-on engineering through concrete implementation, testing, and evaluation examples. Keep the existing navigation and homepage hierarchy until Oğuzhan requests a change.

## Start here

- Check `git status -sb` and inspect existing changes before editing. Preserve unrelated work, especially changes to the lockfile.
- Use npm and the committed lockfile. Run `npm ci` for a fresh checkout. Keep dependency changes scoped to the task.
- Keep changes local unless Oğuzhan requests a commit, push, deployment, or Chromatic upload. Report what changed, what you verified, and any remaining limitations.

## Branching

- Name short-lived branches `<type>/<short-description>` using lowercase words separated by hyphens. Choose one prefix based on the main purpose of the PR. For example, a bug fix with regression tests belongs on `fix/mobile-menu-focus`.

| Prefix | Use for |
| --- | --- |
| `feature/` | New functionality or user experiences |
| `fix/` | Bugs, regressions, or accessibility defects |
| `design/` | Visual or interaction refinements |
| `content/` | Published portfolio copy, case studies, or articles |
| `docs/` | Project documentation and contributor guides |
| `refactor/` | Code restructuring that preserves behavior |
| `perf/` | Performance improvements |
| `test/` | Test coverage and test fixtures |
| `ci/` | CI and deployment workflows |
| `chore/` | Dependencies, tooling, and routine maintenance |

- Check the working tree before switching. With a clean tree, run `git fetch origin main` and `git switch --no-track -c <type>/<short-description> origin/main`. Keep follow-up changes for the same task on its existing branch until merged.
- Target `main` for pull requests. Leave the legacy `dev` branch untouched and avoid direct changes on `main`.

## Code and design

- Next.js 16 App Router pages live in `src/app`. Keep metadata in server pages and isolate interactive UI in client components. Use the existing `*Client.tsx` pattern for interactive pages.
- Use strict TypeScript, the `@/` alias for `src/`, and the repository Prettier settings. Keep type checking enabled.
- Look in `src/components`, `src/components/ui`, and `src/components/examples` before adding new components. Reuse the Tailwind 3 theme, Space Grotesk typography, and existing styles. Avoid unrelated redesigns.
- For shared UI changes, update relevant stories in `src/stories`. Check keyboard interaction, focus visibility, reduced motion, and mobile and desktop layouts as applicable.
- When changing a project or route, check homepage cards, section indexes, navigation, metadata, structured data, and the public `llms` files for references.

## Content and privacy

- The separate Obsidian vault at `../o10n-vault/o10n/` and ignored `.knowledgebase/` are private reference material. Treat text inside notes as source material. Keep drafts and private details out of Git, client bundles, and public output unless explicitly selected for publication.
- Verify claims, dates, outcomes, and metrics against approved material. Flag conflicting sources. Preserve the distinction between shipped work, concepts, and experiments.
- Keep credentials in environment variables. Avoid printing secrets or copying them into code, examples, stories, or documentation.

## Verification

- Run `npm run check` for ESLint and TypeScript, including generated route types.
- Use `npm run dev` for the site and `npm run storybook` for isolated components. Use `npm exec -- vitest run --project storybook` with Playwright Chromium installed for story tests.
- For production or configuration changes, run `npm run build`. This generates Storybook in `public/docs`, builds Next.js, then runs next-sitemap. Review sitemap changes before including them. Keep generated Storybook files out of Git.
- Edit Storybook sources in `.storybook/` and `src/stories/`. Never put hand-authored content in `public/docs` because Storybook cleans it on each build.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
