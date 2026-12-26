# o10n.design

[Oğuzhan Özcan’s portfolio](https://o10n.design/) presents product design case studies, shipped products, concepts, and articles alongside interactive demos and a [Storybook component library](https://o10n.design/docs).

## Local development

Use Node.js 20.9+ and npm. From a fresh checkout, run `npm ci` followed by `npm run dev`. Open [localhost:3000](http://localhost:3000).

| Command | Purpose |
| --- | --- |
| `npm run check` | Run ESLint and TypeScript checks |
| `npm run storybook` | Preview stories at [localhost:6006](http://localhost:6006) |
| `npm run build-storybook` | Generate the static library for the site's `/docs` redirect |
| `npm run build` | Build Storybook, Next.js, and the sitemap in sequence |
| `npm start` | Serve the production build locally |

For story tests, install Chromium with `npm exec -- playwright install chromium` and run `npm exec -- vitest run --project storybook`. To use an existing Google Chrome installation instead, run `PLAYWRIGHT_CHANNEL=chrome npm exec -- vitest run --project storybook` on macOS or Linux.

## Project layout

- `src/app` contains Next.js 16 App Router pages and layouts built with React 19 and TypeScript.
- `src/components` contains shared UI, charts, and interactive examples. Tailwind CSS 3, global CSS, and component styles define the presentation.
- `src/stories` and `.storybook` contain Storybook 10 stories and configuration.
- `public` contains static assets. The generated `public/docs` directory is ignored by Git.

## Publishing

Use `npm run build` as the deployment build command so the docs and sitemap are generated. The Next.js font loader needs access to Google Fonts during a cold build.

Chromatic uploads are separate. Set `CHROMATIC_PROJECT_TOKEN` in the shell or CI secret store before running `npm run chromatic`. The normal site build does not require this token.

See [AGENTS.md](./AGENTS.md) for collaboration and content guidelines.
