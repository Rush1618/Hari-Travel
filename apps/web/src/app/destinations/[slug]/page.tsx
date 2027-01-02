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
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white">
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
                background: 'linear-gradient(90deg, rgba(20, 34, 38, 0.88) 0%, rgba(20, 34, 38, 0.6) 60%, rgba(20, 34, 38, 0.3) 100%)',
              }}
            />
          </>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex items-center gap-2 text-xs text-stone-300">
            <MapPin className="w-4 h-4" strokeWidth={1.5} />
            {destination.scope === 'DOMESTIC' ? 'Domestic destination' : 'International destination'} · {destination.country}
          </div>
          <h1 className="mt-3 text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06]">{destination.name}</h1>
          <p className="mt-3 text-base sm:text-lg text-stone-200 max-w-2xl leading-relaxed">{destination.shortIntro}</p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 w-full space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-6">
            {destination.image && (
              <div className="rounded-2xl overflow-hidden border border-[var(--border-default)] bg-white">
                <div className="aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden">
                  <img src={destination.image} alt={`${destination.name} view`} className="w-full h-full object-cover" />
                </div>
              </div>
            )}
            <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6">
              <h2 className="text-xl font-semibold tracking-[-0.02em] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[var(--brand-primary)]" /> Best travel season
              </h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{destination.bestSeason}</p>
              {destination.scope === 'INTERNATIONAL' && (
                <p className="mt-3 text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Visa, passport validity, and entry requirements change frequently. Always verify current official embassy/consulate advisories before booking.
                  </span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6">
                <h2 className="text-lg font-semibold">Popular attractions</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed list-disc list-inside">
                  {destination.attractions.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6">
                <h2 className="text-lg font-semibold">Curated experiences</h2>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed list-disc list-inside">
                  {destination.experiences.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[var(--border-default)] p-6">
              <h2 className="text-xl font-semibold tracking-[-0.02em] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[var(--brand-accent)]" /> Available packages
              </h2>
              {relatedPackages.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedPackages.map((pkg) => (
                    <div key={pkg.slug} className="rounded-xl border border-[var(--border-default)] p-4">
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                        Quote on request
                      </span>
                      <h3 className="mt-2 font-semibold">{pkg.name}</h3>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{pkg.shortDescription}</p>
                      <Link href={`/packages/${pkg.slug}`} className="mt-3 min-h-[44px] inline-flex items-center text-xs font-semibold text-[var(--brand-primary)] hover:underline">
                        View package details →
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

          <div className="lg:col-span-5">
            <EnquiryForm
              compact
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
