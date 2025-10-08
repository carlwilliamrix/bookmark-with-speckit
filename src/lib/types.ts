export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BookmarkCluster {
  id: string;
  name: string;
  bookmarks: Bookmark[];
}