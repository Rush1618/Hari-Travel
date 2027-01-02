import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { withBasePath } from '@/lib/assets';
import { AlertCircle, ArrowRight, Compass, Home, ShieldCheck, Ship } from 'lucide-react';

export const metadata = {
  title: 'About Us — Hari Holiday Home',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)]">
      <Navbar />
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white py-16">
        <img src={withBasePath('/images/dest-sikkim.jpg')} alt="Sikkim Himalayan sunrise" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative max-w-5xl mx-auto px-6">
          <p className="text-xs font-mono text-amber-300">Who We Are</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">About Hari Holiday Home</h1>
          <p className="mt-3 text-base text-stone-200 max-w-2xl leading-relaxed">
            A travel agency planning domestic and international holidays, customized family itineraries, private luxury villas across India, and cruise holiday enquiries.
          </p>
        </div>
      </section>

      <main id="main-content" className="flex-1 max-w-5xl mx-auto px-6 py-12 w-full space-y-8">
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Company commencement year and verified Mumbai office credentials are pending final owner confirmation before production launch.
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 shadow-sm">
            <Compass className="w-6 h-6 text-[var(--brand-primary)] mb-3" strokeWidth={1.5} />
            <h2 className="font-semibold text-lg">Domestic &amp; International</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              Tailored holidays across 9 Indian regions and 7 international destinations, paced for families, couples, and groups.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 shadow-sm">
            <Home className="w-6 h-6 text-[var(--brand-accent)] mb-3" strokeWidth={1.5} />
            <h2 className="font-semibold text-lg">Private Villas &amp; Stays</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              Exclusive-use luxury villas, bungalows, and farmhouses across India for family get-togethers and small celebrations.
            </p>
          </div>
          <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 shadow-sm">
            <Ship className="w-6 h-6 text-[var(--brand-primary)] mb-3" strokeWidth={1.5} />
            <h2 className="font-semibold text-lg">Cruise Holidays</h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
              Dedicated assistance for Cordelia Cruises cabin selection, sailing dates, and pre/post-cruise arrangements.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[var(--brand-primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h2 className="font-semibold text-lg">Transparent booking process</h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Itemized quotations before payment, server-verified transactions, and vouchers issued only after supplier confirmation.
              </p>
            </div>
          </div>
          <Link
            href="/enquire"
            className="min-h-[44px] shrink-0 inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium px-5 py-2.5 transition-colors"
          >
            Start an enquiry <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
