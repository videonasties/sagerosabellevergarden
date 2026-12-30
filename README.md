# Sage Rosabell Evergarden

A personal portfolio site built with [Eleventy](https://www.11ty.dev/) and
[Tailwind CSS](https://tailwindcss.com/).

## The garden

The hand-coded sub-site (photographs, poems, the site lab, the constellation) lives in
`src/garden/` and is served verbatim at **`/garden/`**. It is not an Eleventy template —
`.eleventy.js` passes the folder straight through to `_site/garden/`, so what is in the
repo is exactly what the browser gets.

- `src/garden/index.html` — the whole page (layout, styles, behaviour)
- `src/garden/content.js` — the only file you edit to change content (photos, poems, prices…)
- `src/garden/sage-web-index.html` — the standalone constellation map
- `src/garden/assets/` — photos (`small/` holds the grid thumbnails), shots, snippets

The landing page links to it with `enter the garden →`; the contact block lists it too.
Full editing notes are in `src/garden/README.md`.

## Requirements

- Node.js 18 or later
- npm

## Getting started

```sh
npm ci
npm run dev
```

The development server serves the site locally and watches the Tailwind source
for changes.

## Production build

```sh
npm run build
```

The generated static site is written to `_site/`. Deploy the contents of that
directory to a static web host. Generated output, installed dependencies, and
the compiled `src/site.css` file are intentionally excluded from Git; the build
recreates them from the tracked source files.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds the site and deploys
`_site/` to GitHub Pages whenever changes are pushed to `main`. In the
repository's **Settings → Pages**, set the build and deployment source to
**GitHub Actions**. The first successful workflow run publishes the site; later
pushes to `main` update it automatically.
