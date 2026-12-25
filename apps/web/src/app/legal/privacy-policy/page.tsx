import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata = { title: 'Privacy Policy — Hari Holiday Home' };

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-4">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Hari Holiday Home collects only the personal data necessary to process your travel enquiries, prepare quotations, manage bookings, and comply with applicable Indian privacy requirements (including the Digital Personal Data Protection Act framework).
        </p>
        <p className="text-sm text-[var(--text-secondary)]">
          Identity or passport documents are never requested at the initial enquiry stage and are collected only when genuinely required by airlines, cruises, hotels, or visa authorities. All sensitive document downloads are access-controlled and logged.
        </p>
      </main>
      <Footer />
    </div>
  );
}
