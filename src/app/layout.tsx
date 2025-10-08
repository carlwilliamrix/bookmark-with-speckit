import type { Metadata } from "next";
import { Inter, Source_Code_Pro } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const sourceCode = Source_Code_Pro({
  subsets: ["latin"],
  variable: "--font-source-code",
});

export const metadata: Metadata = {
  title: "Bookmarks",
  description: "Modern bookmarks organizer with clusters",
};

// src/app/layout.tsx

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sourceCode.variable} antialiased min-h-screen bg-gray-50`}
      >
        {/*
          CHANGE 1: Remove 'container mx-auto px-4' from the main tag.
          The header needs to be outside of any width constraints.
        */}
        <main className="py-0"> 
          {children}
        </main>
      </body>
    </html>
  );
}
