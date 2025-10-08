import Link from 'next/link';
import type { Bookmark } from '@/lib/types';

interface BookmarkCardProps {
  bookmark: Bookmark;
}

export function BookmarkCard({ bookmark }: BookmarkCardProps) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <Link 
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors mb-2">
          {bookmark.title}
        </h3>
      </Link>
      {bookmark.description && (
        <p className="text-sm text-gray-600 mb-3">
          {bookmark.description}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {bookmark.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}