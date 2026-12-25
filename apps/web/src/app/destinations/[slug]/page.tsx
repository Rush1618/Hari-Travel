import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';
import { Calendar, Compass, Info, MapPin } from 'lucide-react';

export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export default async function DestinationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const destination = DESTINATIONS.find((d) => d.slug === slug);
  if (!destination) {
    notFound();
  }

  const relatedPackages = INITIAL_PACKAGES.filter((p) => p.destinationSlug === destination.slug);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <section className="relative overflow-hidden bg-slate-900 text-white py-16">
        {destination.image && (
          <>
            <img
              src={destination.image}
              alt={`${destination.name} landscape`}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, rgba(10, 25, 31, 0.85) 0%, rgba(10, 25, 31, 0.55) 60%, rgba(10, 25, 31, 0.25) 100%)',
              }}
            />
          </>
        )}
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-200">
            <MapPin className="w-4 h-4" strokeWidth={1.5} />
            {destination.scope === 'DOMESTIC' ? 'Domestic destination' : 'International destination'} · {destination.country}
          </div>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">{destination.name}</h1>
          <p className="mt-3 text-lg text-slate-200 max-w-2xl">{destination.shortIntro}</p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-xl bg-white border border-[var(--border-default)] p-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[var(--brand-primary)]" /> Best Travel Season
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{destination.bestSeason}</p>
              {destination.scope === 'INTERNATIONAL' && (
                <p className="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3 flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Visa, passport validity, and entry requirements change frequently. Always verify current official embassy/consulate advisories before booking.
                  </span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-xl bg-white border border-[var(--border-default)] p-6">
                <h2 className="text-lg font-bold">Popular Attractions</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)] list-disc list-inside">
                  {destination.attractions.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-white border border-[var(--border-default)] p-6">
                <h2 className="text-lg font-bold">Curated Experiences</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)] list-disc list-inside">
                  {destination.experiences.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-[var(--border-default)] p-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <Compass className="w-5 h-5 text-[var(--brand-accent)]" /> Available Packages
              </h2>
              {relatedPackages.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedPackages.map((pkg) => (
                    <div key={pkg.slug} className="rounded-lg border border-[var(--border-default)] p-4">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                        Draft / Quote on Request
                      </span>
                      <h3 className="mt-2 font-bold">{pkg.name}</h3>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{pkg.shortDescription}</p>
                      <Link href={`/packages/${pkg.slug}`} className="mt-3 inline-block text-xs font-semibold text-[var(--brand-primary)] hover:underline">
                        View Package Details →
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  Custom itineraries are prepared on request for {destination.name}. Submit an enquiry below to receive a tailored quotation.
                </p>
              )}
            </div>
          </div>

          <div>
            <EnquiryForm
              defaultDestination={destination.name}
              title={`Enquire for ${destination.name}`}
              subtitle="Share your preferred dates and group size for a custom quotation."
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
