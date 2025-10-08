import Papa from 'papaparse';
import { v4 as uuidv4 } from 'uuid';
import { Bookmark } from './types';

export async function parseBookmarksCSV(csvContent: string): Promise<Bookmark[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(csvContent, {
      header: true,
      complete: (results) => {
        const bookmarks: Bookmark[] = results.data.map((row: any) => ({
          id: uuidv4(),
          title: row.title || '',
          url: row.url || '',
          description: row.description || '',
          tags: (row.tags || '').split(',').map((tag: string) => tag.trim()).filter(Boolean),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }));
        resolve(bookmarks);
      },
      error: (error: Error) => reject(error)
    });
  });
}