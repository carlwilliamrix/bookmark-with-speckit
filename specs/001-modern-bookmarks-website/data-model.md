# data-model.md

Entities extracted from spec

1) Cluster
- Description: Named collection of bookmarks.
- Fields:
  - id: string (UUID or short slug)
  - name: string (required)
  - createdAt: string (ISO 8601)
  - bookmarkIds: string[] (ordered list of Bookmark ids)
- Validation rules:
  - name: non-empty, max length 100
- State transitions:
  - create -> active
  - delete -> removed (client-side: removal from persisted list)

2) Bookmark
- Description: Individual saved link inside a Cluster.
- Fields:
  - id: string (UUID)
  - title: string (required)
  - url: string (required, validated as URL)
  - description: string (optional)
  - tags: string[] (optional)
  - createdAt: string (ISO 8601)
  - clusterId: string (foreign key to Cluster)
- Validation rules:
  - title: non-empty, max length 200
  - url: must match simple URL regex (http(s):// or mailto: allowed)

Sample JSON shape (bookmarks.json)

{
  "clusters": [
    {
      "id": "c-1",
      "name": "Design",
      "createdAt": "2025-10-07T12:00:00Z",
      "bookmarkIds": ["b-1", "b-2"]
    }
  ],
  "bookmarks": [
    {
      "id": "b-1",
      "title": "Example",
      "url": "https://example.com",
      "description": "An example site",
      "tags": ["reference"],
      "createdAt": "2025-10-07T12:00:00Z",
      "clusterId": "c-1"
    }
  ]
}

Notes on storage
- Seeded data is generated at build time into `public/data/bookmarks.json` from CSV. Runtime mutations persist to `localStorage` under key `bookmarks:v1`.

# End of data-model
