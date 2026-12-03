# Sage Rosabell Evergarden

A personal portfolio site built with [Eleventy](https://www.11ty.dev/) and
[Tailwind CSS](https://tailwindcss.com/).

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
