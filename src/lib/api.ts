import fs from 'fs/promises';
import path from 'path';
import type { BookmarkCluster } from './types';

export async function getBookmarks(): Promise<BookmarkCluster[]> {
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'bookmarks.json');
    const jsonData = await fs.readFile(filePath, 'utf-8');
    const data = JSON.parse(jsonData);
    return data as BookmarkCluster[];
  } catch (error) {
    console.error('Error loading bookmarks:', error);
    return [];
  }
}