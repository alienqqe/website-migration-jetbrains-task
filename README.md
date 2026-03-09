# Kotlin Website Homepage Migration (React Router 7 + SSR)

This repository contains the migration of the legacy Kotlin homepage assignment to **React Router 7 Framework Mode** with **Server-Side Rendering (SSR)**.

Source project:

- https://github.com/JetBrains/kotlin-web-site-jetsites-internship-2026

## What was migrated

- Homepage layout and section structure.
- Existing styles (`scss`) and static assets.
- Existing interactive behavior:
  - Programming language tab switching.
  - Usage cards sorting toggle (with `localStorage` persistence).
- Continued usage of `@rescui` components.

## SSR notes

- SSR is enabled in [`react-router.config.ts`](./react-router.config.ts) with `ssr: true`.
- Browser-only code paths were adapted to avoid SSR crashes (`window`, `document`, `localStorage`).
- The app is hydrated client-side after server render.

## Run locally

Requirements:

- Node.js 20+ recommended
- npm

Install dependencies:

```bash
npm install --legacy-peer-deps
```

Run development server:

```bash
npm run dev
```

The app runs at:

- http://localhost:5173

## Build and run production

Build:

```bash
npm run build
```

Run built server:

```bash
npm run start
```
