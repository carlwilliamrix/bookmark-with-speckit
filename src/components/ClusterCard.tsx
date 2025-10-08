import type { BookmarkCluster } from '@/lib/types';
import { BookmarkCard } from './BookmarkCard';

interface ClusterCardProps {
  cluster: BookmarkCluster;
}

export function ClusterCard({ cluster }: ClusterCardProps) {
  return (
    <section className="bg-gray-50 rounded-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        {cluster.name}
        <span className="ml-2 text-sm font-normal text-gray-500">
          ({cluster.bookmarks.length})
        </span>
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cluster.bookmarks.map((bookmark) => (
          <BookmarkCard key={bookmark.id} bookmark={bookmark} />
        ))}
      </div>
    </section>
  );
}