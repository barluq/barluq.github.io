# barluq.com — personal site

Single-page personal site for Lukas Bares (handle `barluq`): software, security
and the occasional map. Dark violet, hard-edged, terminal-flavoured design.
Live at https://barluq.com.

## Stack

- Astro 7 static site, TypeScript strict. No UI framework, no SSR, no database.
- One page `/` with sections Hero, Ticker, Compare, About, Open Source, Timeline and Contact.
  `/404`, `/cookies` and `/accessibility` are standalone pages; `/version.json`
  is a static deployment metadata endpoint.
- Pushes to `main` only run the `Validate` workflow. Production is deployed to
  GitHub Pages by `.github/workflows/deploy.yml` when a `vMAJOR.MINOR.PATCH`
  tag is pushed, or manually for a rollback. Tags must match `package.json`.
  Node is pinned in `.node-version`; no manual deploy step.
- Custom domain through `public/CNAME`; `site` in `astro.config.mjs` must stay
  `https://barluq.com`.

## Commands

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
npm run generate-images   # only when the mark or social card copy changes
```

`npm run check` and `npm run build` must pass before merging.

## Architecture

- `src/pages/index.astro` composes the page in order: Hero, Ticker, About,
  Projects, Contact.
- All copy, nav items, projects and contact links live in the typed `site`
  object in `src/data/site.ts`. Edit content there, not in components.
- Components in `src/components/` are presentational. Shared styles live in
  `src/styles/global.css`; reuse `.container`, `.section`, `.section-head`,
  `.eyebrow`, `.lead`, `.principle`, `.project-card`, `.pill`,
  `.button-primary`, `.button-secondary` and the `.contact-*` primitives
  before adding CSS.
- `src/layouts/Layout.astro` owns head metadata, JSON-LD, fonts, the skip link
  and the reveal-on-scroll observer.
- `src/pages/version.json.ts` prerenders the deployment metadata: version from
  `package.json`, short commit and UTC build time.
- `public/` is only for fixed URLs (favicons, manifest, CNAME, robots.txt,
  social card). Generated files are committed so builds do not need the network.

## Adding or changing a section

1. Add a typed content object to `site` in `src/data/site.ts`.
2. Add a nav item to `site.nav` if it belongs in the header.
3. Create a component using the existing pattern:
   `<section class="section" id="..." aria-labelledby="...-title" tabindex="-1">`
   with `SectionHeading`, then the shared primitives.
4. Render it in `src/pages/index.astro` in the intended order.
5. Run `npm run check && npm run build` and check mobile, keyboard navigation,
   anchor offset and reduced motion.

## Design conventions

- Palette and spacing come from CSS custom properties at the top of
  `global.css`. Keep the dark violet direction; do not introduce light-mode
  sections.
- Typography: Unbounded (`--font-display`), Space Grotesk (`--font-body`),
  JetBrains Mono (`--font-mono`) and Permanent Marker (`--font-brush`), all
  self-hosted from Fontsource. The `@fontsource` CSS is imported in
  `Layout.astro`; do not switch to CDN-loaded fonts. Labels, tags and terminal
  copy use mono and uppercase. The brush face is **hero only** — never use it
  for section headings or body copy.
- The look is deliberately hard-edged: square-ish corners, 1px borders, offset
  shadows and dotted/dashed rules. Avoid soft corporate gradients and pill
  buttons.
- Motion is subtle and always disabled under `prefers-reduced-motion`.

## Conventions

- Copy is en-GB, direct and concrete. Keep the punk tone, but stay legible.
- Astro and CSS use tabs, single quotes and semicolons. TypeScript and `.mjs`
  files use two-space indentation, single quotes and semicolons. Match the
  surrounding file.
- Accessibility target is WCAG 2.2 AA. Keep landmarks, the skip link,
  `aria-labelledby` on sections, visible focus styles and reduced-motion
  handling. Update `src/pages/accessibility.astro` whenever that behaviour
  changes, and keep its known-limitations list honest.
- No third-party scripts, externally loaded fonts, analytics or cookies. The
  CSP in `astro.config.mjs` allows self-hosted resources only; keep it that way.
- External links use `rel="noopener noreferrer"`.
- Do not edit generated or ignored paths: `dist/`, `.astro/`, `node_modules/`.

## Documentation

- [docs/RELEASING.md](docs/RELEASING.md)
- https://docs.astro.build/en/guides/routing/
- https://docs.astro.build/en/basics/astro-components/
- https://docs.astro.build/en/guides/styling/
- https://docs.astro.build/en/guides/fonts/
- https://docs.astro.build/en/guides/deploy/github/
