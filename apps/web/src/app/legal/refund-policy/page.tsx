import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata = { title: 'Refund Policy — Hari Holiday Home' };

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-4">
        <h1 className="text-3xl font-bold">Refund Policy</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Approved refunds are calculated after deducting applicable supplier cancellation charges and actual payment gateway/bank processing fees, and are processed to the original payment channel. Final refund timelines and credit-note options are subject to owner-confirmed policy terms.
        </p>
      </main>
      <Footer />
    </div>
  );
}
