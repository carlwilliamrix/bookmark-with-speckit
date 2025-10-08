# Implementation Plan: Modern Bookmarks Website

**Branch**: `001-modern-bookmarks-website` | **Date**: 2025-10-07 | **Spec**: specs/001-modern-bookmarks-website/spec.md
**Input**: Feature specification from `/specs/001-modern-bookmarks-website/spec.md`

## Summary

Build a small, responsive static Next.js site (static export) that displays bookmarks organized into clusters. Seed data will come from CSV files converted at build time into `public/data/bookmarks.json`. Runtime CRUD (add/delete/create cluster) will be supported in the browser and persisted to `localStorage`. No backend or database will be used for MVP.

## Technical Context

**Language/Version**: TypeScript (Node 18+ for build scripts)  
**Primary Dependencies**: Next.js (static export), React, Tailwind CSS (styling), uuid (id generation), papaparse (CSV parsing at build time)  
**Storage**: Build-time CSV -> `public/data/bookmarks.json` (seed). Runtime persistence via `localStorage` (key: `bookmarks:v1`). No server database.  
**Testing**: Jest for unit tests, Playwright for E2E smoke tests; axe-core for accessibility checks in E2E.  
**Target Platform**: Static web (exported site) — hosts: Vercel, Netlify, GitHub Pages compatible (static export).  
**Project Type**: frontend (Next.js static site)  
**Performance Goals**: Initial payload < 300 KB gzipped for typical landing page; interactions (add/delete) update UI within 250 ms on modern devices.  
**Constraints**: Must be fully deployable as a static site. No runtime server APIs; runtime data mutations are client-side only.  
**Scale/Scope**: Support up to 1000 bookmarks in seed data without significant UI slowdown (client-side performance considerations noted in Phase 1).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Constitution (project) requires a minimal static web app with index.html, style.css, script.js or equivalent. This plan uses a Next.js static export which meets the "static web app" requirement because the site is exported to static HTML/CSS/JS and seeded data is static JSON. PASS.
- Security: No server-side secrets. PASS.
- Accessibility: basic semantic HTML and readable text required — plan includes axe-core runs. PASS.

## Project Structure

```
frontend/
├── components/        # React components (ClusterCard, BookmarkCard, Modal, Forms)
├── pages/             # Next.js pages (index.tsx, _app.tsx)
├── public/
│   └── data/          # bookmarks.json (generated at build-time)
├── scripts/
│   └── csv-to-json.js # build helper to convert CSV -> JSON
├── styles/
└── tests/
```

**Structure Decision**: Use a single Next.js project (frontend) at repo root; adapt `package.json` scripts for build/export. Put seed CSV in `data/` and generated JSON in `public/data/`.

## Complexity Tracking

No constitution violations detected. Static export and localStorage-based persistence keep architecture simple.

## Phase 0: Research (outputs: research.md)

- Resolved: TypeScript chosen, CSV build-time conversion chosen, localStorage for runtime persistence, Tailwind CSS for styling, Jest+Playwright for tests.
- See `specs/001-modern-bookmarks-website/research.md` for decisions and rationale.

## Phase 1: Design & Contracts (outputs: data-model.md, contracts/, quickstart.md)

- Data model created at `specs/001-modern-bookmarks-website/data-model.md`.
- Client-side storage contract created at `specs/001-modern-bookmarks-website/contracts/local-storage-contract.md`.
- Quickstart and build instructions created at `specs/001-modern-bookmarks-website/quickstart.md`.

## Agent context update

- Will run agent update script to add TypeScript/Next.js/Tailwind context to Copilot file.
