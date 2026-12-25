import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Grievance & Customer Support — Hari Holiday Home',
};

export default function SupportPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-6">
        <h1 className="text-3xl font-bold">Grievance & Customer Support</h1>
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          Registered customers can raise and track support tickets, modification requests, and cancellation requests directly inside the{' '}
          <Link href="/my-trips" className="text-[var(--brand-primary)] font-semibold underline">
            My Trips Portal
          </Link>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
}
