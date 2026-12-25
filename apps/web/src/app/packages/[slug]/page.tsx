import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { INITIAL_PACKAGES } from '@/lib/catalog';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export function generateStaticParams() {
  return INITIAL_PACKAGES.map((p) => ({ slug: p.slug }));
}

export default async function PackageDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pkg = INITIAL_PACKAGES.find((p) => p.slug === slug);
  if (!pkg) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-6 text-xs text-[var(--text-secondary)]">
          <Link href="/packages" className="hover:underline">Packages</Link> / <span>{pkg.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--brand-primary)]">
                  {pkg.destinationName}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                  Draft / Awaiting Owner Price & Date Verification
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold">{pkg.name}</h1>
              <p className="mt-3 text-[var(--text-secondary)]">{pkg.shortDescription}</p>

              <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Pricing Unit: <strong>Custom Quotation</strong>. Exact per-person or per-couple pricing, travel dates, hotel category, and supplier availability are confirmed in your written quotation before any payment is requested.
                </span>
              </div>

              <h2 className="mt-8 text-lg font-bold">Key Highlights</h2>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                {pkg.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--brand-primary)]" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <EnquiryForm
              defaultDestination={pkg.destinationName}
              defaultCategory={pkg.category}
              title={`Request Quote: ${pkg.name}`}
              subtitle="Submit your travel dates and group size to receive a verified quotation."
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
