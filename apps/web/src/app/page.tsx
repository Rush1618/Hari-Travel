import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { SocialUpdatesFeed } from '@/components/SocialUpdatesFeed';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';
import { ArrowRight, Compass, Home, MapPin, Search, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  const domesticCount = DESTINATIONS.filter((d) => d.scope === 'DOMESTIC').length;
  const internationalCount = DESTINATIONS.filter((d) => d.scope === 'INTERNATIONAL').length;
  const featuredDestinations = DESTINATIONS.filter((d) => d.image).slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar />

      {/* Scene Hero */}
      <section className="relative overflow-hidden bg-[var(--bg-ink)] text-white">
        <img
          src="/images/hero-coast.jpg"
          alt="Sunlit Indian coastline with turquoise water and palm trees"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10, 25, 31, 0.82) 0%, rgba(10, 25, 31, 0.54) 55%, rgba(10, 25, 31, 0.14) 100%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-16 lg:pt-28 lg:pb-20">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-slate-200 tracking-normal">
              Hari Holiday Home · Domestic, International, Villas &amp; Cruises
            </p>
            <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08]">
              Holidays planned around your pace, your group, and your dates
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              From Indian coastal and Himalayan circuits to private luxury villas, international getaways, and Cordelia Cruises—every itinerary is quoted transparently before you book.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/destinations"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium px-6 py-3 transition-colors"
              >
                Explore holidays <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
              <Link
                href="/custom-trip"
                className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-6 py-3 border border-white/25 transition-colors"
              >
                Plan a custom trip
              </Link>
            </div>
          </div>

          {/* Search Panel rising from bottom edge */}
          <form
            action="/search"
            method="GET"
            className="mt-14 rounded-2xl bg-white text-slate-900 p-4 sm:p-5 border border-slate-900/10 shadow-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end"
          >
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Destination</label>
              <input
                name="q"
                placeholder="Goa, Kerala, Maldives"
                className="w-full h-11 rounded-lg border border-slate-900/15 px-3 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Departure city</label>
              <input
                name="from"
                placeholder="Mumbai"
                className="w-full h-11 rounded-lg border border-slate-900/15 px-3 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Start date</label>
              <input
                name="date"
                type="date"
                className="w-full h-11 rounded-lg border border-slate-900/15 px-3 text-sm tabular-nums text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">Category</label>
              <select
                name="category"
                className="w-full h-11 rounded-lg border border-slate-900/15 px-3 text-sm bg-white text-slate-900"
              >
                <option value="">All holidays</option>
                <option value="Family">Family</option>
                <option value="Honeymoon">Honeymoon</option>
                <option value="Villa">Villas &amp; farmhouses</option>
                <option value="Cruise">Cruises</option>
                <option value="Adventure">Adventure</option>
              </select>
            </div>
            <button
              type="submit"
              className="h-11 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Search className="w-4 h-4" strokeWidth={1.5} /> Search
            </button>
          </form>
        </div>
      </section>

      {/* Photographed Destinations */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Popular destinations</h2>
            <p className="mt-1.5 text-sm text-slate-600 tabular-nums">
              {domesticCount} domestic India destinations and {internationalCount} international destinations
            </p>
          </div>
          <Link href="/destinations" className="text-sm font-medium text-[var(--brand-primary)] hover:underline">
            View all {domesticCount + internationalCount} destinations →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredDestinations.map((dest) => (
            <div
              key={dest.slug}
              className="rounded-xl bg-white border border-slate-900/10 hover:border-[var(--brand-primary)]/40 transition-colors overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                {dest.image && (
                  <div className="aspect-video w-full overflow-hidden bg-slate-100">
                    <img
                      src={dest.image}
                      alt={`${dest.name} travel destination`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                      <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} /> {dest.country}
                    </span>
                    <span className="font-mono text-[11px]">{dest.scope === 'DOMESTIC' ? 'Domestic' : 'International'}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{dest.name}</h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">{dest.shortIntro}</p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-slate-900/8 flex justify-between items-center text-xs font-medium">
                <Link href={`/destinations/${dest.slug}`} className="text-[var(--brand-primary)] hover:underline">
                  Explore →
                </Link>
                <Link href={`/enquire?destination=${encodeURIComponent(dest.name)}`} className="text-slate-600 hover:text-slate-900 transition-colors">
                  Request quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Holidays (Initial Verification Catalogue) */}
      <section className="relative overflow-hidden py-16 border-y border-[var(--border-default)]">
        <img
          src="/images/dest-rajasthan.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#EAE4D8]/85" />
        <div className="relative max-w-7xl mx-auto px-6 w-full">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-[var(--text-primary)]">Featured packages</h2>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                Initial catalogue entries held in draft state while dates and pricing are confirmed with the owner
              </p>
            </div>
            <Link href="/packages" className="text-sm font-medium text-[var(--brand-primary)] hover:underline">
              View all packages →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INITIAL_PACKAGES.map((pkg) => {
              const pkgDest = DESTINATIONS.find((d) => d.slug === pkg.destinationSlug);
              return (
                <div key={pkg.slug} className="rounded-xl border border-[var(--border-default)] bg-white overflow-hidden flex flex-col justify-between shadow-sm">
                  <div>
                    {pkgDest?.image && (
                      <div className="aspect-video w-full overflow-hidden bg-[var(--bg-subtle)]">
                        <img src={pkgDest.image} alt={pkg.name} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="p-5">
                      <span className="font-mono text-[11px] text-[var(--brand-accent)]">
                        Draft · Custom quote
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">{pkg.name}</h3>
                      <p className="mt-1 text-xs text-[var(--brand-primary)] font-medium">{pkg.destinationName}</p>
                      <p className="mt-2 text-xs text-[var(--text-secondary)] leading-relaxed">{pkg.shortDescription}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 border-t border-[var(--border-default)] flex items-center justify-between text-xs font-medium">
                    <Link href={`/packages/${pkg.slug}`} className="text-[var(--brand-primary)] hover:underline">
                      View details →
                    </Link>
                    <Link
                      href={`/enquire?destination=${encodeURIComponent(pkg.destinationName)}`}
                      className="px-3 py-1.5 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white transition-colors"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Villas & Cruises Photographed Split Showcase */}
      <section className="py-16 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-2xl bg-white border border-slate-900/10 overflow-hidden flex flex-col justify-between">
          <div className="aspect-video w-full overflow-hidden bg-slate-100">
            <img
              src="/images/villa-panchgani.jpg"
              alt="Private hillside villa in Panchgani overlooking misty hills"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Private luxury villas &amp; farmhouses</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Private holiday homes, bungalows, and celebration properties across India — including Panchgani Luxury 3 BHK Villa and group stays for family get-togethers.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/villas"
                className="px-4 py-2.5 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium transition-colors"
              >
                Explore villas
              </Link>
              <Link
                href="/farmhouses"
                className="px-4 py-2.5 rounded-lg border border-slate-900/15 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Group &amp; celebration stays
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-900/10 overflow-hidden flex flex-col justify-between">
          <div className="aspect-video w-full overflow-hidden bg-slate-100">
            <img
              src="/images/cruise-cordelia.jpg"
              alt="Modern ocean cruise ship sailing at sunset"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Cordelia Cruises &amp; sea holidays</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Plan your cruise getaway with cabin guidance, departure schedule checks, and pre/post-cruise transfers handled by our cruise desk.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/cruises/cordelia"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white text-sm font-medium transition-colors"
              >
                Request cruise availability <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Travel Inspiration & Themes */}
      <section className="py-14 max-w-7xl mx-auto px-6 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">Travel by occasion</h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Choose a holiday style or enter your own manual requirements below
            </p>
          </div>
          <Link href="/custom-trip" className="text-sm font-medium text-[var(--brand-primary)] hover:underline">
            Open custom planner →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Family holidays', href: '/enquire?category=Family' },
            { label: 'Honeymoon escapes', href: '/enquire?category=Honeymoon' },
            { label: 'Weekend villas', href: '/villas' },
            { label: 'Adventure & Ladakh', href: '/destinations/ladakh' },
            { label: 'Group celebrations', href: '/farmhouses' },
            { label: 'Cordelia Cruises', href: '/cruises/cordelia' },
          ].map((theme) => (
            <Link
              key={theme.label}
              href={theme.href}
              className="rounded-xl bg-white border border-[var(--border-default)] hover:border-[var(--brand-primary)] p-4 text-sm font-medium text-[var(--text-primary)] transition-colors flex items-center justify-between"
            >
              <span>{theme.label}</span>
              <ArrowRight className="w-4 h-4 text-[var(--brand-primary)] shrink-0" strokeWidth={1.5} />
            </Link>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 bg-[var(--bg-subtle)] border-y border-[var(--border-default)]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-[var(--brand-primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h3 className="font-semibold text-sm text-[var(--text-primary)]">Personalized trip planning</h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                Tailored domestic, international, and group itineraries built around your dates and budget.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[var(--brand-primary)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h3 className="font-semibold text-sm text-[var(--text-primary)]">Transparent quotations &amp; payments</h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                Itemized quotes with clear inclusions, exclusions, and server-verified payment tracking.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Home className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <h3 className="font-semibold text-sm text-[var(--text-primary)]">Dedicated villa &amp; group desk</h3>
              <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                Specialized assistance for private villas, farmhouses, and family celebrations across India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Synced Facebook Updates */}
      <SocialUpdatesFeed />

      {/* Custom Travel Enquiry Section */}
      <section className="relative overflow-hidden py-16">
        <img
          src="/images/dest-kashmir.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#142226]/75 backdrop-blur-[1px]" />
        <div className="relative max-w-5xl mx-auto px-6 w-full">
          <EnquiryForm />
        </div>
      </section>

      <Footer />
    </div>
  );
}
