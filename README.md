# ConqDev

The ConqDev organization portfolio: a responsive studio site showcasing our
engineering capabilities, selected work, and ways to get in touch.

## Tech stack

- React and TypeScript
- Vite
- Tailwind CSS
- GSAP and Lenis for motion and scrolling

## Local development

Install [Bun](https://bun.sh/), then run:

```sh
bun install --frozen-lockfile
bun run dev
```

Vite prints the local development URL in the terminal.

## Checks

```sh
bun run lint
bun run build
```

To preview the production build locally:

```sh
bun run preview
```

## Deploy to Vercel

Import the GitHub repository into [Vercel](https://vercel.com/). Vercel detects
the Vite app and builds it on each deployment. If configuring build settings
manually, use:

- **Build command:** `bun run build`
- **Output directory:** `dist`
- **Install command:** `bun install --frozen-lockfile`

This is a static frontend; no environment variables are required for the
current build.
