import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'Contact Us — Hari Holiday Home',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Reach our travel consultants via the enquiry form below.
          </p>
        </div>

        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Verified office address, phone/WhatsApp number, and support email from the legacy site are held in pending-verification status until signed off by the business owner.
          </span>
        </div>

        <EnquiryForm title="Send Us a Message" />
      </main>
      <Footer />
    </div>
  );
}
