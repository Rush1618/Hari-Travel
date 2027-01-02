import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { withBasePath } from '@/lib/assets';
import { AlertCircle, Clock, MessageSquare, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Contact Us — Hari Holiday Home',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-14">
        <img src={withBasePath('/images/dest-goa.jpg')} alt="Goa coast" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative max-w-7xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Get In Touch</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">Contact our travel desk</h1>
          <p className="mt-2 text-sm text-stone-200 max-w-2xl">
            Share your holiday, villa, or cruise requirements. Every enquiry receives a tracking reference number.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-7xl mx-auto px-6 py-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Verified office address, phone/WhatsApp number, and support email are held in pending-verification status until signed off by the business owner.
              </span>
            </div>

            <div className="flex-1 rounded-2xl bg-white border border-[var(--border-default)] p-6 space-y-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[var(--brand-primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h2 className="font-semibold text-sm">Enquiry &amp; Quotation Desk</h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Submit the 3-step form to receive an enquiry ID and track your quotation inside My Trips.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[var(--border-default)]">
                <Clock className="w-5 h-5 text-[var(--brand-primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h2 className="font-semibold text-sm">Existing Booking Support</h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Already have a booking? Sign in to{' '}
                    <Link href="/my-trips" className="text-[var(--brand-primary)] font-medium underline">My Trips</Link>{' '}
                    to submit modification or cancellation requests.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-3 border-t border-[var(--border-default)]">
                <ShieldCheck className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <h2 className="font-semibold text-sm">Verified Payments Only</h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Never transfer funds without a formal quotation reference inside your My Trips portal.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm title="Send Us a Message" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
