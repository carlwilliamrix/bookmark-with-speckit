# research.md

Feature: Modern Bookmarks Website — research decisions

Decision 1: Use TypeScript for the frontend
- Decision: Adopt TypeScript for the Next.js codebase.
- Rationale: Type safety helps prevent runtime errors, improves DX for component and data model contracts, and aligns with modern Next.js projects. It provides clearer interfaces for data-model and contracts artifacts.
- Alternatives considered: Plain JavaScript (simpler, but less type safety). Chosen because the project expects data contracts and predictable data shapes.

Decision 2: Static site build: convert CSV -> JSON at build time
- Decision: Keep source data in CSV (or similar) in `data/` and run a small Node script during the build to convert CSV to a JSON file placed in `public/data/bookmarks.json` for the static site to consume.
- Rationale: Next.js static export does not support runtime server APIs; converting at build time produces static assets that are safe to ship and keeps the site fully static while allowing in-browser CRUD via localStorage.
- Alternatives considered:
  - Parse CSV at runtime via fetch: requires the CSV to be publicly accessible and parsed in-browser; works but duplicates parsing overhead per user.
  - Use a serverless API for runtime mutations: contradicts "static site" requirement.

Decision 3: CRUD runtime via in-browser persistence (localStorage)
- Decision: Implement add/delete/create-cluster operations in the browser and persist changes into `localStorage` (seeded from the build-time JSON). No server-side persistence for MVP.
- Rationale: Matches "no database" and static deployment constraints while delivering full CRUD-like UX in the browser. Implements undo/confirmation UI patterns for safe deletion.
- Alternatives considered:
  - Remote persistence (not allowed by spec).  
  - Use indexedDB instead of localStorage: indexedDB is more robust for larger datasets but increases complexity; localStorage is adequate for MVP and simpler.

Decision 4: UI framework and styling
- Decision: Next.js + React (Next.js implicit) and Tailwind CSS for rapid responsive layout.
- Rationale: Tailwind keeps CSS surface small, accelerates building a responsive UI, and plays well with static export.
- Alternatives considered: plain CSS or a component library (e.g., Chakra UI). Tailwind chosen for small footprint and speed.

Decision 5: Testing strategy
- Decision: Use Jest for unit tests and Playwright for end-to-end smoke tests (manual or CI). Accessibility checks via axe-core during E2E.
- Rationale: Lightweight automated tests to validate primary flows and success criteria.

Open items resolved
- TypeScript chosen.
- Modal detail view and delete confirmation chosen (from spec clarifications).


# End of research
