import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { AdminProvider } from '@/context/AdminContext';
import { SearchProvider } from '@/context/SearchContext';
import { ReadingProgressProvider } from '@/context/ReadingProgressContext';
import AdminModal from '@/components/AdminModal';
import SearchModal from '@/components/search/SearchModal';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'My Notes — Multi-Course Study Platform',
  description: 'A multi-course knowledge base: chapters, lecture notes, slide decks, interactive quizzes, flashcards, and transcripts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('mynotes_theme');
                  var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                  document.documentElement.setAttribute('data-theme', theme);
                  document.documentElement.classList.remove('dark', 'sepia', 'light');
                  document.documentElement.classList.add(theme);
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <AdminProvider>
            <ReadingProgressProvider>
              <SearchProvider>
                <Navbar />
                <main className="flex-1 flex flex-col w-full">
                  {children}
                </main>
                <Footer />
                <AdminModal />
                <SearchModal />
              </SearchProvider>
            </ReadingProgressProvider>
          </AdminProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

