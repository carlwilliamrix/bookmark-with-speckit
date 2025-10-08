# tasks.md — Modern Bookmarks Website

Feature: Modern Bookmarks Website
Branch: `001-modern-bookmarks-website`
Spec: `specs/001-modern-bookmarks-website/spec.md`
Plan: `specs/001-modern-bookmarks-website/plan.md`

Summary
- Build a responsive static Next.js site that displays bookmarks grouped in clusters. Seed data comes from CSV converted at build time into `public/data/bookmarks.json`. Runtime CRUD is implemented in-browser and persisted to `localStorage`.

Phases
- Phase 1: Setup (project initialization)
- Phase 2: Foundational (blocking prerequisites)
- Phase 3: User Story 1 (P1) — Landing page & viewing bookmarks (MVP)
- Phase 4: User Story 2 (P1) — Add bookmark
- Phase 5: User Story 3 (P2) — Delete bookmark (with confirmation)
- Phase 6: User Story 4 (P2) — Create cluster
- Final Phase: Polish, testing, accessibility, and deployment

Task numbering rules: sequential T001, T002 ...

---

Phase 1 — Setup (project initialization)
- Goal: Create repo-level scaffolding, install dependencies, and add build helpers so the team can run, build, and export the static site.

T001 — Initialize Next.js TypeScript project and install dependencies (FOUNDATIONAL)
- Files/paths:
  - `package.json`
  - `tsconfig.json`
  - `next.config.js`
  - `postcss.config.js`, `tailwind.config.js`, `styles/globals.css`
- Steps:
  1. `npx create-next-app@latest . --typescript --eslint` (or scaffold equivalent)
  2. Install Tailwind CSS and set up per Tailwind docs: `npm install -D tailwindcss postcss autoprefixer` and `npx tailwindcss init -p`.
  3. Install runtime libs: `npm install uuid papaparse`
- Deliverable: Working `npm run dev` showing Next.js starter page.
- Parallelizable: no (modifies many shared files)

T002 — Add scripts and build helpers for CSV -> JSON conversion (FOUNDATIONAL)
- Files/paths:
  - `scripts/csv-to-json.js`
  - `data/example-bookmarks.csv`
  - `package.json` scripts: `scripts.generate-seed`
- Steps:
  1. Create `scripts/csv-to-json.js` that reads `data/bookmarks.csv` and writes `public/data/bookmarks.json` using `papaparse` or Node CSV parser.
  2. Add `"generate-seed": "node scripts/csv-to-json.js data/bookmarks.csv public/data/bookmarks.json"` to `package.json`.
- Deliverable: Running `npm run generate-seed` produces `public/data/bookmarks.json`.
- Parallelizable: [P]

T003 — Add minimal layout, global styles and Tailwind integration (FOUNDATIONAL)
- Files/paths:
  - `pages/_app.tsx`
  - `styles/globals.css`
- Steps:
  1. Create `_app.tsx` to include Tailwind global CSS.
  2. Create responsive container and base typographic styles.
- Deliverable: App renders with Tailwind styles applied.
- Parallelizable: [P]

T004 — Add repository docs and quickstart (FOUNDATIONAL)
- Files/paths:
  - `README.md`
  - `specs/001-modern-bookmarks-website/quickstart.md` (already present)
- Steps:
  1. Add a root `README.md` referencing the quickstart.
  2. Document `npm install`, `npm run generate-seed`, `npm run dev`, `npm run build && npm run export`.
- Deliverable: Clear developer onboarding.
- Parallelizable: [P]

---

Phase 2 — Foundational (blocking prerequisites for all stories)
- Goal: Implement core data contracts, localStorage adapter, and shared UI components used by all stories.

T005 — Implement client-side storage module (contracts implementation)
- Files/paths:
  - `src/lib/storage.ts` (implements contract)
  - `specs/001-modern-bookmarks-website/contracts/local-storage-contract.md` (reference)
- Steps:
  1. Implement TypeScript functions: `loadSeedData`, `loadState`, `persistState`, `getClusters`, `getBookmarks`, `addBookmark`, `deleteBookmark`, `createCluster`, `resetToSeed`.
  2. Ensure functions mutate in-memory state and persist to `localStorage` under `bookmarks:v1`.
  3. Unit-test core functions (optional — tests not requested in spec). If adding tests, create `tests/unit/storage.test.ts`.
- Deliverable: `src/lib/storage.ts` with working in-memory + localStorage persistence.
- Parallelizable: no (core module used by UI components)

T006 — Create data types (TypeScript interfaces) and utility helpers
- Files/paths:
  - `src/types.ts`
  - `src/lib/validators.ts` (url validation)
- Steps:
  1. Create `Cluster` and `Bookmark` interfaces matching `data-model.md`.
  2. Add `isValidUrl()` helper and simple validators for required fields.
- Deliverable: Types and validators used by storage and UI.
- Parallelizable: [P]

T007 — Create shared UI components: Modal, Button, Form controls
- Files/paths:
  - `src/components/Modal.tsx`
  - `src/components/Button.tsx`
  - `src/components/FormField.tsx`
- Steps:
  1. Implement accessible Modal component used for bookmark detail and delete confirmation.
  2. Add Button and FormField components with basic styling.
- Deliverable: Reusable components for story UIs.
- Parallelizable: [P]

T008 — Create ClusterCard and BookmarkCard components (visual primitives)
- Files/paths:
  - `src/components/ClusterCard.tsx`
  - `src/components/BookmarkCard.tsx`
- Steps:
  1. Implement ClusterCard: shows cluster name and list/preview of bookmark titles.
  2. Implement BookmarkCard: shows title, short URL, and click handler to open modal.
- Deliverable: Visual units used in landing page and modals.
- Parallelizable: [P]

---

Phase 3 — User Story 1 (P1) — Landing page & viewing bookmarks (MVP)
- Story Goal: Render landing page with clusters and allow viewing bookmark details in a modal.
- Independent test: Run `npm run dev`, open `/` and confirm clusters render and clicking a bookmark opens a modal with title, URL, description and tags.

T009 — Implement index page and cluster layout
- Files/paths:
  - `pages/index.tsx`
  - `src/components/ClusterGrid.tsx`
- Steps:
  1. Index page loads state: `loadState()` from storage module and passes clusters/bookmarks to components.
  2. Implement `ClusterGrid` to layout clusters responsively (grid on desktop, stacked on mobile).
- Deliverable: Landing page showing clusters.
- Parallelizable: no (relies on storage module)

T010 — Implement bookmark detail modal (modal overlay as chosen)
- Files/paths:
  - `src/components/BookmarkModal.tsx`
- Steps:
  1. Use `Modal` component to render bookmark details with a close action.
  2. Ensure modal is accessible (focus trap, ESC to close).
- Deliverable: Clicking a bookmark opens modal showing details.
- Parallelizable: [P]

T011 — Wire click handlers and state propagation
- Files/paths:
  - `src/hooks/useBookmarks.ts` (optional custom hook)
- Steps:
  1. Implement small hook or context to manage selected bookmark and modal open/close state.
  2. Ensure index page uses hook to open modal when bookmark clicked.
- Deliverable: Working interaction to open modal from bookmark card.
- Parallelizable: [P]

Checkpoint: Manual smoke test — verify SC-001 and SC-005 (rendering and locate within 10s up to 100 bookmarks)

---

Phase 4 — User Story 2 (P1) — Add bookmark
- Story Goal: Allow users to add a bookmark into an existing cluster via a form and see it appear in the cluster.
- Independent test: Open cluster, open Add form, add title+url, submit, confirm new bookmark appears.

T012 — Create Add Bookmark form UI
- Files/paths:
  - `src/components/AddBookmarkForm.tsx`
- Steps:
  1. Create form fields: title (required), url (required), description (optional), tags (optional).
  2. Use validators from `src/lib/validators.ts` and show friendly messages.
- Deliverable: Add Bookmark form component.
- Parallelizable: [P]

T013 — Implement addBookmark integration with storage module
- Files/paths:
  - `src/lib/storage.ts` (addBookmark already defined in contract)
  - `pages/index.tsx` (or cluster detail UI) wiring
- Steps:
  1. Invoke `addBookmark(clusterId, data)` and update UI state.
  2. Persist via `persistState()` inside `addBookmark` implementation.
- Deliverable: New bookmark appears after submission.
- Parallelizable: no (ties into core storage)

Checkpoint: Manual test — confirm SC-002 (add appears within 3s)

---

Phase 5 — User Story 3 (P2) — Delete bookmark (requires confirmation)
- Story Goal: Enable safe deletion of bookmarks with confirmation modal and optional undo UX.
- Independent test: Delete a bookmark and confirm it is removed and persisted.

T014 — Implement delete confirmation modal & delete action
- Files/paths:
  - `src/components/DeleteConfirm.tsx`
  - `src/lib/storage.ts` (deleteBookmark)
- Steps:
  1. Create `DeleteConfirm` modal; present when user clicks delete on `BookmarkCard`.
  2. Call `deleteBookmark(bookmarkId)` after user confirms and update UI.
- Deliverable: Safe delete flow with confirmation.
- Parallelizable: [P]

T015 — (Optional) Implement undo snackbar for deletions
- Files/paths:
  - `src/components/Snackbar.tsx`
- Steps:
  1. After deletion, show snackbar with "Undo" for 5–10s which restores previous state if clicked.
  2. Implement state snapshot/restore logic in storage module or UI layer.
- Deliverable: Undo UX for deletes.
- Parallelizable: [P]

Checkpoint: Manual test — confirm SC-003 (delete removed within 2s and persisted)

---

Phase 6 — User Story 4 (P2) — Create cluster
- Story Goal: Allow users to create named clusters and display them on the landing page.
- Independent test: Create a cluster named "X" and confirm it appears and accepts bookmarks.

T016 — Create Create Cluster UI & integration
- Files/paths:
  - `src/components/CreateClusterForm.tsx`
  - `src/lib/storage.ts` (createCluster)
- Steps:
  1. Implement form with cluster name input and create action.
  2. Update UI to insert the new cluster in the state and persist.
- Deliverable: New cluster can be created and accepts bookmarks.
- Parallelizable: [P]

Checkpoint: Manual test — create cluster and add a bookmark to it

---

Final Phase — Polish, testing, accessibility, and deployment
- Goal: Complete cross-cutting tasks, run tests, address accessibility, and prepare static export.

T017 — Add responsive layout polish and performance checks
- Files/paths:
  - `src/components/*` (ClusterGrid, Cards)
  - `styles/
- Steps:
  1. Verify rendering on 320px, 768px, 1366px. Adjust grid and spacing.
  2. Run Lighthouse and optimize images and critical CSS if needed.
- Deliverable: UI meets SC-005.
- Parallelizable: [P]

T018 — Add basic automated tests (optional)
- Files/paths:
  - `tests/` (unit tests), `e2e/` (Playwright)
- Steps:
  1. Add Jest unit tests for `src/lib/storage.ts` (add/delete/create cluster).
  2. Add Playwright E2E to smoke test primary flows (view, add, delete, create cluster).
- Deliverable: Automated smoke tests.
- Parallelizable: [P]

T019 — Prepare static export and deployment steps
- Files/paths:
  - `package.json` scripts: `build`, `export`
- Steps:
  1. Run `npm run build` and `npm run export`. Confirm `out/` contains static site.
  2. Add instructions to `README.md` for deploying to Netlify/GitHub Pages/Vercel (static export route).
- Deliverable: Deployable static output.
- Parallelizable: [P]

T020 — Write developer docs and maintenance notes
- Files/paths:
  - `docs/` or `specs/001-modern-bookmarks-website/` updates
- Steps:
  1. Document local dev workflow, seed data format, and troubleshooting notes.
- Deliverable: Completed docs for handoff.
- Parallelizable: [P]

---

Dependencies & Execution order (story completion graph)
- Foundational tasks (T001-T004) must complete before T005 (storage) and T009 (index page) begin.
- T005 (storage) and T006 (types) must complete before story-specific UI (T009-T016) begin.
- Story order: US1 (T009-T011) → US2 (T012-T013) → US3 (T014-T015) → US4 (T016)

Parallel execution examples
- While T001 must run first, T002 and T003 and T004 are parallelizable and can be worked on simultaneously by different engineers.
- Within a story, UI component implementation (e.g., `ClusterCard`, `BookmarkCard`) can be parallelized with styling and tests.

Validation
- Each story phase contains independent test criteria (manual smoke tests). Implementations should be verified against Acceptance Scenarios in `specs/001-modern-bookmarks-website/spec.md`.

MVP suggestion
- Implement only Phase 1, Phase 2, and Phase 3 (T001-T011) to deliver a usable MVP: landing page with clusters and bookmark detail modal, seeded from CSV and persisted in localStorage.

---

Task counts & summary
- Total tasks: 20 (T001-T020)
- Tasks per story:
  - US1 (P1): 3 tasks (T009-T011)
  - US2 (P1): 2 tasks (T012-T013)
  - US3 (P2): 2 tasks (T014-T015)
  - US4 (P2): 1 task (T016)
- Parallel opportunities: many [P] tasks are flagged for parallel work (UI components, scripts, docs, tests)

# End of tasks.md
