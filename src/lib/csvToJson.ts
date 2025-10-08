import fs from 'fs/promises';
import path from 'path';
import Papa from 'papaparse';
import { v4 as uuidv4 } from 'uuid';
import type { Bookmark, BookmarkCluster } from './types';

interface RawBookmark {
  title: string;
  url: string;
  description: string;
  tags: string;
  cluster: string;
}

export async function convertCsvToJson() {
  try {
    // Read the CSV file
    const csvPath = path.join(process.cwd(), 'public', 'data', 'bookmarks.csv');
    const csvContent = await fs.readFile(csvPath, 'utf-8');

    // Parse CSV
    const results = Papa.parse<RawBookmark>(csvContent, {
      header: true,
      skipEmptyLines: true,
    });

    if (results.errors.length > 0) {
      throw new Error(`CSV parsing errors: ${JSON.stringify(results.errors)}`);
    }

    // Group by cluster
    const clusterMap = new Map<string, Bookmark[]>();
    
    results.data.forEach((row) => {
      const bookmark: Bookmark = {
        id: uuidv4(),
        title: row.title.trim(),
        url: row.url.trim(),
        description: row.description.trim(),
        tags: row.tags.split(',').map(tag => tag.trim()),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      const clusterName = row.cluster.trim();
      if (!clusterMap.has(clusterName)) {
        clusterMap.set(clusterName, []);
      }
      clusterMap.get(clusterName)?.push(bookmark);
    });

    // Convert to clusters array
    const clusters: BookmarkCluster[] = Array.from(clusterMap.entries()).map(([name, bookmarks]) => ({
      id: uuidv4(),
      name,
      bookmarks,
    }));

    // Write JSON file
    const outputPath = path.join(process.cwd(), 'public', 'data', 'bookmarks.json');
    await fs.writeFile(outputPath, JSON.stringify(clusters, null, 2));

    console.log('Successfully converted CSV to JSON');
    return clusters;
  } catch (error) {
    console.error('Error converting CSV to JSON:', error);
    throw error;
  }
}