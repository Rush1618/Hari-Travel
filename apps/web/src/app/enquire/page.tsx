import { Suspense } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquireClient } from './EnquireClient';

export const metadata = {
  title: 'Enquire Now — Hari Holiday Home',
};

export default function EnquirePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Suspense
          fallback={
            <div className="rounded-2xl bg-white border border-[var(--border-default)] p-8 text-sm text-[var(--text-secondary)]">
              Loading enquiry form...
            </div>
          }
        >
          <EnquireClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
