# Mohamed Hussien · Portfolio

My portfolio site: selected work (including private and company projects, shown with screenshots
and a description of what I built), open-source projects, experience and skills.

Built with Next.js (App Router, static export) and TypeScript, deployed to GitHub Pages with GitHub Actions.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build   # static site in ./out
```

## Edit content

- `data/profile.ts`: intro, skills, experience, education and contact links
- `data/projects.ts`: projects; add screenshots as described in `public/shots/README.md`

## Deploy

The live site is served from the `gh-pages` branch (Settings → Pages → Deploy from a branch → `gh-pages` / root).
To update it, run `npm run build`, then commit the contents of `out/` (plus an empty `.nojekyll`) to `gh-pages`.

`.github/workflows/deploy.yml` can do this automatically instead: set Pages to "GitHub Actions" and add a
`push` trigger for `main`.
