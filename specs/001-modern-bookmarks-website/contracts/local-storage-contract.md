# contracts/local-storage-contract.md

Purpose
- Define the client-side contract for data access and mutation in a static Next.js site with no backend.

Type definitions (TypeScript)

```ts
interface Cluster {
  id: string;
  name: string;
  createdAt: string; // ISO
  bookmarkIds: string[];
}

interface Bookmark {
  id: string;
  title: string;
  url: string;
  description?: string;
  tags?: string[];
  createdAt: string;
  clusterId: string;
}
```

Module API (pure client-side functions) — contract

- loadSeedData(): Promise<{clusters: Cluster[]; bookmarks: Bookmark[];}>
  - Loads `public/data/bookmarks.json` (the build-time seed) and returns parsed objects.

- loadState(): {clusters: Cluster[]; bookmarks: Bookmark[]}
  - Loads persisted runtime state from `localStorage` (if present) or returns seed data.

- persistState(state): void
  - Writes the runtime state into `localStorage` under `bookmarks:v1`.

- getClusters(): Cluster[]
  - Returns clusters from runtime state.

- getBookmarks(clusterId?: string): Bookmark[]
  - Returns all bookmarks or bookmarks filtered by clusterId.

- addBookmark(clusterId: string, bookmarkData: {title:string;url:string;description?:string;tags?:string[]}): Bookmark
  - Creates a new Bookmark, assigns id and createdAt, inserts into bookmarks and cluster.bookmarkIds, persists state, returns the new Bookmark.
  - Validation: title required, url must pass URL format check.

- deleteBookmark(bookmarkId: string): boolean
  - Removes bookmark from bookmarks and removes its id from cluster.bookmarkIds, persists state, returns true on success.
  - Caller must perform UI confirmation before invoking.

- createCluster(name: string): Cluster
  - Creates a new cluster with unique id and persists state.

- resetToSeed(): void
  - Clears runtime state and re-seeds from `public/data/bookmarks.json`.

Notes
- All state-mutating functions MUST be synchronous for simple UI flow (they mutate an in-memory JS object and then persist to localStorage).
- For undo UX on delete, UI should snapshot the previous state and call `persistState()` after undo window expires.

# End of local-storage-contract
