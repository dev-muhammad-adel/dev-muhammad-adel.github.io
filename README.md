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

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages
(Settings → Pages → Source: GitHub Actions). If the repository is not `<user>.github.io`, set
`NEXT_PUBLIC_BASE_PATH=/<repo-name>` for the build step.
