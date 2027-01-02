import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';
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
  const destImage = DESTINATIONS.find((d) => d.slug === pkg.destinationSlug)?.image;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        <div className="mb-5 text-xs text-[var(--text-secondary)]">
          <Link href="/packages" className="hover:underline">Packages</Link> / <span>{pkg.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full rounded-2xl bg-white border border-[var(--border-default)] overflow-hidden flex flex-col">
              {destImage && (
                <div className="aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden bg-[var(--bg-subtle)]">
                  <img src={destImage} alt={pkg.name} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--bg-subtle)] text-[var(--brand-primary)]">
                  {pkg.destinationName}
                </span>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-amber-900">
                  Draft / Awaiting Owner Price & Date Verification
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.02em]">{pkg.name}</h1>
              <p className="mt-3 text-[var(--text-secondary)] leading-relaxed">{pkg.shortDescription}</p>

              <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Pricing Unit: <strong>Custom Quotation</strong>. Exact per-person or per-couple pricing, travel dates, hotel category, and supplier availability are confirmed in your written quotation before any payment is requested.
                </span>
              </div>

              <h2 className="mt-8 text-lg font-semibold">Key highlights</h2>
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
          </div>

          <div className="lg:col-span-5">
            <EnquiryForm
              compact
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
