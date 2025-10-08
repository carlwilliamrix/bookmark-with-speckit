# quickstart.md

Quickstart — Run the MVP locally (Next.js static)

Prerequisites
- Node.js 18+ (or LTS), npm or pnpm

Steps

1. Install dependencies

```bash
npm install
```

2. Place CSV seed data
- Add `bookmarks.csv` to `data/` (project root) or edit the example at `specs/001-modern-bookmarks-website/example-data/bookmarks.csv`.

3. Generate seed JSON from CSV (build-time step)
- A small Node script is provided at `scripts/csv-to-json.js` that converts CSV to `public/data/bookmarks.json`.

```bash
node scripts/csv-to-json.js data/bookmarks.csv public/data/bookmarks.json
```

4. Run development server

```bash
npm run dev
# Opens at http://localhost:3000
```

5. Build and export static site

```bash
npm run build
npm run export
# Output in out/ for static hosting
```

6. Testing
- Unit tests: `npm test`
- E2E smoke: `npx playwright test` (if configured)

Notes
- Runtime CRUD actions persist to localStorage; to reset state, clear `localStorage` or run the Reset button in UI (if implemented).

# End of quickstart
