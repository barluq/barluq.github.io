# barluq.com

Personal single-page site for **Lukas Bares** — dark, purple, terminal-flavoured.
Live at [https://barluq.com](https://barluq.com).

Built with [Astro](https://astro.build) as a fully static site. No UI framework,
no database, no analytics, no third-party scripts.

## Stack

- Astro 7 static site generation, TypeScript strict.
- Hand-written CSS with custom properties in `src/styles/global.css`.
- Fonts self-hosted from npm through Fontsource (Unbounded, Space Grotesk,
  JetBrains Mono, Permanent Marker). Builds do not fetch fonts from a CDN.
- Deployed to GitHub Pages by GitHub Actions when a release tag is pushed.
  Pushes to `main` only run validation.

## Requirements

- Node.js `26.13.0` (pinned in `.node-version`; anything `>=22.23.4` should work).
- npm with the committed `package-lock.json`.

## Commands

```sh
npm ci
npm run dev          # local dev server
npm run check        # astro check
npm run build        # production build to dist/
npm run preview      # preview the production build
npm run generate-images  # regenerate favicons, app icons and og-image.png
```

`npm run check` and `npm run build` are the checks that matter — they must pass
before merging.

## Project structure

```
src/
├── data/site.ts        # all copy, nav, projects and links
├── layouts/Layout.astro
├── pages/
│   ├── index.astro     # composes the single page
│   ├── 404.astro
│   └── version.json.ts # deployment metadata endpoint
├── components/         # presentational section components
└── styles/global.css   # design tokens and shared primitives
public/                 # fixed URLs: favicons, manifest, CNAME, robots.txt
scripts/                # one-off asset generation
docs/RELEASING.md       # versioning, releases and rollback
.github/workflows/      # CI and tag-triggered Pages deployment
```

## Editing content

Everything visitors read lives in `src/data/site.ts` — name, hero copy, ticker
items, about text, toolbox, projects, contact details and nav links.

The `projects` array currently contains **placeholders**. Replace each entry
with real work:

```ts
{
  title: 'Project name',
  description: 'One or two sentences about what it does.',
  tags: ['Astro', 'TypeScript'],
  year: '2026',
  href: 'https://github.com/barluq/...',
  linkLabel: 'View source',
}
```

Add or remove entries freely; the grid renders whatever is in the array.

## Adding a section

1. Add a typed content object to `site` in `src/data/site.ts`.
2. Create `src/components/YourSection.astro` using the existing pattern:
   `<section class="section" id="..." aria-labelledby="...-title" tabindex="-1">`.
3. Render it in `src/pages/index.astro` in the intended order.
4. Add a nav item to `site.nav` if it should appear in the header.
5. Run `npm run build` and check mobile, keyboard navigation and reduced motion.

## Images

`public/favicon.svg` is the source mark. Raster icons are rendered from it and
the social card is drawn by the same script; all outputs are committed, so
builds never need the network:

```sh
npm run generate-images
```

Re-run it only if the mark or the social card copy changes.

## Versioning and releases

The version lives in `package.json`. `main` is the integration branch: pushes
and pull requests run validation but do not deploy. Production is deployed only
when an annotated `vMAJOR.MINOR.PATCH` tag is pushed.

```sh
npm version patch -m "chore(release): v%s"
git push origin main --follow-tags
gh release create v1.0.1 --generate-notes
```

Use `minor` or `major` instead of `patch` as appropriate. See
[docs/RELEASING.md](docs/RELEASING.md) for the full convention, verification
steps and rollback instructions.

## Deployment

Pushes and pull requests to `main` run `.github/workflows/ci.yml` — install from
the lockfile, type check and production build — without deploying.

Pushing a valid release tag runs `.github/workflows/deploy.yml`, which checks out
the tag, verifies that it matches `package.json`, builds, uploads the GitHub
Pages artifact and deploys it. Manual runs accept a release tag, which also
provides the rollback path. There is no `gh-pages` branch.

The deployed version is available at:

```sh
curl -s https://barluq.com/version.json
```

One-time repository setup:

1. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
2. **Custom domain:** `barluq.com` (the committed `public/CNAME` binds Pages to it).
3. **Enforce HTTPS** once the certificate has been issued.

DNS records for the apex domain:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `barluq.github.io` |

Add the matching AAAA records for IPv6, and remove any conflicting old records
for `@` or `www`.

`astro.config.mjs` sets `site: 'https://barluq.com'`, which drives canonical
URLs, the sitemap and social metadata.
