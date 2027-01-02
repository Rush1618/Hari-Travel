import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SearchClient } from './SearchClient';

export const metadata = {
  title: 'Search Holidays — Hari Holiday Home',
};

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <Suspense
          fallback={
            <div className="rounded-xl bg-white border border-[var(--border-default)] p-6 text-sm text-[var(--text-secondary)]">
              Loading search results...
            </div>
          }
        >
          <SearchClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
