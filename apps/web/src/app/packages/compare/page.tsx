import Link from 'next/link';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { INITIAL_PACKAGES } from '@/lib/catalog';

export const metadata = {
  title: 'Compare Holiday Packages — Hari Holiday Home',
};

export default function ComparePackagesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl font-bold">Compare Holiday Packages</h1>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Side-by-side comparison using consistent pricing units. Packages currently in draft show &ldquo;Custom Quote&rdquo; until owner-verified pricing is published.
        </p>

        <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--border-default)] bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-secondary)]">
              <tr>
                <th className="p-4">Package</th>
                <th className="p-4">Destination</th>
                <th className="p-4">Category</th>
                <th className="p-4">Pricing Unit</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-default)]">
              {INITIAL_PACKAGES.map((pkg) => (
                <tr key={pkg.slug}>
                  <td className="p-4 font-semibold">{pkg.name}</td>
                  <td className="p-4">{pkg.destinationName}</td>
                  <td className="p-4">{pkg.category}</td>
                  <td className="p-4">Custom Quotation</td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900">
                      Draft / Unverified
                    </span>
                  </td>
                  <td className="p-4">
                    <Link href={`/packages/${pkg.slug}`} className="text-[var(--brand-primary)] font-semibold hover:underline">
                      View / Enquire
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </div>
  );
}
