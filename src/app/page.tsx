import { BookmarkGrid } from '@/components/BookmarkGrid';
import { getBookmarks } from '@/lib/api';


// src/app/page.tsx

export default async function Home() {
  const clusters = await getBookmarks();

  return (
    // The outer div maintains spacing between sections (space-y-8)
    <div className="space-y-8">
      
      {/* 1. FULL-WIDTH HEADER: The <header> itself stretches end-to-end.
      */}
      <header className="bg-gray-800 text-white py-10">
        {/* 2. ALIGNMENT CONTAINER: This inner div constrains the text 
            to align perfectly with the content below it.
        */}
        <div className="container mx-auto text-center px-4">
          <h1 className="text-5xl font-extrabold mb-2">
            My Bookmarks
          </h1>
          <p className="text-gray-400 text-lg">
            Your modern bookmarks organizer
          </p>
        </div>
      </header>

      {/* 3. CONTENT CONTAINER: This div uses the exact same class 
          to ensure the grid content aligns with the header text above.
      */}
      <div className="container mx-auto px-4">
        {/* You may want to add your "Development Resources" title here */}
        <BookmarkGrid clusters={clusters} />
      </div>
    </div>
  );
}