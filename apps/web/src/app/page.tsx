import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';
import { SocialUpdatesFeed } from '@/components/SocialUpdatesFeed';
import { DestinationExplorer } from '@/components/DestinationExplorer';
import { SignatureEscapes } from '@/components/SignatureEscapes';
import { HolidayJourneyStepper } from '@/components/HolidayJourneyStepper';
import { FaqAccordion } from '@/components/FaqAccordion';
import { HeroBackgroundCarousel } from '@/components/HeroBackgroundCarousel';
import { ScrollReveal } from '@/components/ScrollReveal';
import { DestinationMarquee } from '@/components/DestinationMarquee';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';
import { withBasePath } from '@/lib/assets';
import { ArrowRight, Check, Compass, Home, Search, ShieldCheck } from 'lucide-react';

const TRAVEL_THEMES = [
  {
    label: 'Family holidays',
    subtitle: 'All-age pacing and comfort',
    href: '/enquire?category=Family',
    image: withBasePath('/images/dest-kerala.jpg'),
  },
  {
    label: 'Honeymoon escapes',
    subtitle: 'Secluded resorts and lagoons',
    href: '/enquire?category=Honeymoon',
    image: withBasePath('/images/dest-maldives.jpg'),
  },
  {
    label: 'Weekend villas',
    subtitle: 'Private 3 BHK+ stays',
    href: '/villas',
    image: withBasePath('/images/villa-panchgani.jpg'),
  },
  {
    label: 'Mountain expeditions',
    subtitle: 'Ladakh, Kashmir and Sikkim',
    href: '/destinations/ladakh',
    image: withBasePath('/images/dest-himachal.jpg'),
  },
  {
    label: 'Island and beach',
    subtitle: 'Goa and Andaman coves',
    href: '/destinations/andaman-and-nicobar',
    image: withBasePath('/images/dest-andaman.jpg'),
  },
  {
    label: 'Sea and cruise holidays',
    subtitle: 'Cordelia Cruises desk',
    href: '/cruises/cordelia',
    image: withBasePath('/images/cruise-cordelia.jpg'),
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Responsive Full-Viewport Hero (clean un-zoomed photo ratio on mobile, full-bleed on desktop) */}
        <section className="relative">
          <div className="relative bg-[var(--bg-ink)] text-white overflow-hidden min-h-[430px] sm:min-h-[500px] lg:min-h-[100dvh] flex flex-col justify-end">
            <HeroBackgroundCarousel />

            <div className="relative flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-[clamp(5.5rem,13dvh,9.5rem)] lg:pb-[clamp(1.75rem,4.5dvh,3.75rem)] flex flex-col justify-end gap-[clamp(1.75rem,5dvh,3.75rem)]">
              <div className="max-w-2xl">
                <h1 className="text-[2rem] sm:text-5xl lg:text-[clamp(2.8rem,4.2vw+1dvh,4.5rem)] font-medium tracking-[-0.02em] leading-[1.06] animate-rise-1">
                  Holidays planned around <em className="italic text-amber-200 font-medium">your dates</em>
                </h1>
                <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-stone-200 leading-relaxed max-w-xl animate-rise-2">
                  Domestic India and international tours, private luxury villas, and Cordelia Cruises with itemized INR quotations.
                </p>

                <div className="mt-6 sm:mt-7 flex flex-row flex-wrap items-center gap-2.5 sm:gap-3.5 animate-rise-3">
                  <Link
                    href="/destinations"
                    className="btn-shimmer group min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--brand-accent)] hover:bg-amber-600 text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 transition-all duration-300 ease-out hover:-translate-y-0.5"
                  >
                    <span>Explore holidays</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
                  </Link>
                  <Link
                    href="/custom-trip"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-white/14 hover:bg-white/24 backdrop-blur-sm text-white text-xs sm:text-sm font-medium px-4 sm:px-6 py-2.5 sm:py-3 border border-white/25 transition-all duration-300 ease-out hover:-translate-y-0.5"
                  >
                    Plan a custom trip
                  </Link>
                </div>
              </div>

              {/* Desktop Frosted Trip Finder Bar (inside hero) */}
              <form
                action={withBasePath('/search/')}
                method="GET"
                aria-label="Search holidays"
                className="hidden lg:grid rounded-2xl bg-white/92 backdrop-blur-xl text-[var(--text-primary)] p-[clamp(1rem,2dvh,1.5rem)] shadow-2xl border border-white/40 grid-cols-5 gap-4 items-end animate-rise-4"
              >
                <div>
                  <label htmlFor="hero-search-dest" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Destination
                  </label>
                  <input
                    id="hero-search-dest"
                    name="q"
                    placeholder="Goa, Kerala, Maldives"
                    className="w-full min-h-[44px] h-[clamp(2.75rem,5.2dvh,3.25rem)] rounded-xl border border-[var(--border-default)] bg-white/90 px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
                  />
                </div>
                <div>
                  <label htmlFor="hero-search-from" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Departure city
                  </label>
                  <input
                    id="hero-search-from"
                    name="from"
                    placeholder="Mumbai"
                    className="w-full min-h-[44px] h-[clamp(2.75rem,5.2dvh,3.25rem)] rounded-xl border border-[var(--border-default)] bg-white/90 px-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
                  />
                </div>
                <div>
                  <label htmlFor="hero-search-date" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Start date
                  </label>
                  <input
                    id="hero-search-date"
                    name="date"
                    type="date"
                    className="w-full min-h-[44px] h-[clamp(2.75rem,5.2dvh,3.25rem)] rounded-xl border border-[var(--border-default)] bg-white/90 px-3.5 text-sm tabular-nums text-[var(--text-primary)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
                  />
                </div>
                <div>
                  <label htmlFor="hero-search-cat" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                    Category
                  </label>
                  <select
                    id="hero-search-cat"
                    name="category"
                    className="w-full min-h-[44px] h-[clamp(2.75rem,5.2dvh,3.25rem)] rounded-xl border border-[var(--border-default)] bg-white/90 px-3.5 text-sm text-[var(--text-primary)] transition-colors focus:border-[var(--brand-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]/15"
                  >
                    <option value="">All holidays</option>
                    <option value="Family">Family</option>
                    <option value="Honeymoon">Honeymoon</option>
                    <option value="Villa">Villas and farmhouses</option>
                    <option value="Cruise">Cruises</option>
                    <option value="Adventure">Adventure</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="btn-shimmer min-h-[44px] h-[clamp(2.75rem,5.2dvh,3.25rem)] rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 ease-out hover:-translate-y-0.5"
                >
                  <Search className="w-4 h-4" strokeWidth={1.5} />
                  <span>Search holidays</span>
                </button>
              </form>
            </div>
          </div>

          {/* Mobile & Tablet Compact Trip Finder Card (sits cleanly below photo so hero stays un-zoomed) */}
          <div className="lg:hidden relative z-10 px-4 sm:px-6 -mt-6 pb-6 bg-[var(--bg-canvas)]">
            <form
              action={withBasePath('/search/')}
              method="GET"
              aria-label="Search holidays mobile"
              className="rounded-2xl bg-white text-[var(--text-primary)] p-4 shadow-lg border border-[var(--border-default)] grid grid-cols-2 gap-3 items-end"
            >
              <div>
                <label htmlFor="m-search-dest" className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                  Destination
                </label>
                <input
                  id="m-search-dest"
                  name="q"
                  placeholder="Goa, Kerala"
                  className="w-full h-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/40 px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
              <div>
                <label htmlFor="m-search-from" className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                  From city
                </label>
                <input
                  id="m-search-from"
                  name="from"
                  placeholder="Mumbai"
                  className="w-full h-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/40 px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                />
              </div>
              <div>
                <label htmlFor="m-search-date" className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                  Start date
                </label>
                <input
                  id="m-search-date"
                  name="date"
                  type="date"
                  className="w-full h-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/40 px-2.5 text-xs tabular-nums text-[var(--text-primary)]"
                />
              </div>
              <div>
                <label htmlFor="m-search-cat" className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                  Category
                </label>
                <select
                  id="m-search-cat"
                  name="category"
                  className="w-full h-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-canvas)]/40 px-2.5 text-xs text-[var(--text-primary)]"
                >
                  <option value="">All holidays</option>
                  <option value="Family">Family</option>
                  <option value="Honeymoon">Honeymoon</option>
                  <option value="Villa">Villas</option>
                  <option value="Cruise">Cruises</option>
                  <option value="Adventure">Adventure</option>
                </select>
              </div>
              <button
                type="submit"
                className="btn-shimmer col-span-2 min-h-[44px] h-11 rounded-xl bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Search className="w-4 h-4" strokeWidth={1.5} />
                <span>Search holidays</span>
              </button>
            </form>
          </div>
        </section>

        {/* Infinite Luxury Destination Ribbon */}
        <DestinationMarquee />

        {/* Interactive Popular Destinations Explorer */}
        <ScrollReveal variant="up">
          <DestinationExplorer />
        </ScrollReveal>

        {/* Dark Coastal Signature Showcase (Villas, Cruises, Circuits) */}
        <ScrollReveal variant="scale" delayMs={60}>
          <SignatureEscapes />
        </ScrollReveal>

        {/* Visual Photographic Travel Themes */}
        <section className="py-8 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="flex items-end justify-between gap-3 mb-4 sm:mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                Explore by travel style
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)]">
                Pick a holiday style or plan custom
              </p>
            </div>
            <Link href="/custom-trip" className="shrink-0 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[var(--brand-primary)] hover:underline pb-0.5">
              <span className="hidden sm:inline">Open custom planner</span>
              <span className="sm:hidden">Custom</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="flex sm:grid overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory scroll-px-4 gap-3.5 sm:gap-5 pb-1 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid-cols-2 lg:grid-cols-3">
            {TRAVEL_THEMES.map((theme, idx) => (
              <ScrollReveal
                key={theme.label}
                variant="scale"
                delayMs={idx * 70}
                className="w-[78vw] max-w-[300px] sm:w-auto sm:max-w-none shrink-0 snap-start flex"
              >
                <Link
                  href={theme.href}
                  className="group relative block w-full rounded-2xl overflow-hidden aspect-[4/3] border border-[var(--border-default)] hover:border-[var(--brand-primary)]/50 transition-all duration-500 ease-out hover:-translate-y-1"
                >
                  <Image
                    src={theme.image}
                    alt={theme.label}
                    fill
                    sizes="(max-width: 639px) 78vw, (max-width: 1023px) 50vw, 33vw"
                    quality={76}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end justify-between p-4 sm:p-5">
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-white">{theme.label}</h3>
                      <p className="text-xs text-stone-200 mt-0.5">{theme.subtitle}</p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white/15 group-hover:bg-[var(--brand-accent)] text-white flex items-center justify-center transition-colors shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Featured Packages */}
        <section className="py-8 sm:py-16 bg-[var(--bg-subtle)] border-y border-[var(--border-default)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <div className="flex items-end justify-between gap-3 mb-4 sm:mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  Featured packages
                </h2>
                <p className="hidden sm:block mt-1.5 text-sm text-[var(--text-secondary)]">
                  Curated holiday ideas: request a custom quotation for your dates, hotel preference, and group size.
                </p>
              </div>
              <Link href="/packages" className="shrink-0 inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[var(--brand-primary)] hover:underline pb-0.5">
                <span className="hidden sm:inline">View all packages</span>
                <span className="sm:hidden">View all</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="flex md:grid overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory scroll-px-4 gap-3.5 md:gap-6 pb-1 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 md:grid-cols-2 lg:grid-cols-4">
              {INITIAL_PACKAGES.map((pkg, idx) => {
                const pkgDest = DESTINATIONS.find((d) => d.slug === pkg.destinationSlug);
                return (
                  <ScrollReveal
                    key={pkg.slug}
                    variant="scale"
                    delayMs={idx * 80}
                    className="w-[80vw] max-w-[320px] md:w-auto md:max-w-none shrink-0 snap-start flex"
                  >
                    <div
                      className="w-full rounded-2xl border border-[var(--border-default)] bg-[var(--bg-surface)] overflow-hidden flex flex-col justify-between hover:border-[var(--brand-primary)]/45 transition-all duration-500 ease-out hover:-translate-y-1"
                    >
                      <div>
                        {pkgDest?.image && (
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-subtle)]">
                            <Image
                              src={pkgDest.image}
                              alt={pkg.name}
                              fill
                              sizes="(max-width: 767px) 80vw, (max-width: 1023px) 50vw, 25vw"
                              quality={75}
                              className="object-cover"
                            />
                          </div>
                        )}
                        <div className="p-4 sm:p-5">
                          <span className="text-xs font-medium text-[var(--brand-accent)]">
                            Quote on request
                          </span>
                          <h3 className="mt-1 text-base sm:text-lg font-semibold text-[var(--text-primary)]">{pkg.name}</h3>
                          <p className="mt-0.5 text-xs text-[var(--brand-primary)] font-medium">{pkg.destinationName}</p>
                          <ul className="mt-2.5 space-y-1 text-xs text-[var(--text-secondary)]">
                            {pkg.highlights.map((h, hIdx) => (
                              <li key={h} className={`${hIdx > 1 ? 'hidden sm:flex' : 'flex'} items-center gap-1.5`}>
                                <Check className="w-3.5 h-3.5 text-[var(--brand-primary)] shrink-0" strokeWidth={2} />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="px-5 py-3.5 border-t border-[var(--border-default)] flex items-center justify-between text-xs font-medium">
                        <Link href={`/packages/${pkg.slug}`} className="min-h-[44px] inline-flex items-center gap-1 text-[var(--brand-primary)] hover:underline">
                          <span>View details</span>
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </Link>
                        <Link
                          href={`/enquire?destination=${encodeURIComponent(pkg.destinationName)}`}
                          className="min-h-[40px] inline-flex items-center px-3.5 py-2 rounded-lg bg-[var(--brand-primary)] hover:bg-[var(--brand-primary-hover)] text-white transition-colors"
                        >
                          Enquire
                        </Link>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive 4-Step Booking Journey */}
        <ScrollReveal variant="scale">
          <HolidayJourneyStepper />
        </ScrollReveal>

        {/* Synced Facebook Updates */}
        <SocialUpdatesFeed />

        {/* Why Choose Us */}
        <section className="py-7 sm:py-12 bg-[var(--bg-subtle)] border-y border-[var(--border-default)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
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
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">Transparent quotations and payments</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Itemized quotes with clear inclusions, exclusions, and server-verified payment tracking.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Home className="w-5 h-5 text-[var(--brand-accent)] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <h3 className="font-semibold text-sm text-[var(--text-primary)]">Dedicated villa and group desk</h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                  Specialized assistance for private villas, farmhouses, and family celebrations across India.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive FAQ Accordion */}
        <ScrollReveal>
          <FaqAccordion />
        </ScrollReveal>

        {/* Custom Travel Enquiry Section */}
        <ScrollReveal>
          <section className="relative overflow-hidden py-12 sm:py-16">
            <Image
              src={withBasePath('/images/dest-kashmir.jpg')}
              alt=""
              fill
              sizes="100vw"
              quality={70}
              aria-hidden="true"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[var(--bg-ink-scrim)]" />
            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 w-full">
              <EnquiryForm />
            </div>
          </section>
        </ScrollReveal>
      </main>
      <Footer />
    </div>
  );
}
