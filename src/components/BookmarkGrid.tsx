import type { BookmarkCluster } from '@/lib/types';
import { ClusterCard } from './ClusterCard';

interface BookmarkGridProps {
  clusters: BookmarkCluster[];
}

export function BookmarkGrid({ clusters }: BookmarkGridProps) {
  return (
    <div className="space-y-8">
      {clusters.map((cluster) => (
        <ClusterCard key={cluster.id} cluster={cluster} />
      ))}
    </div>
  );
}