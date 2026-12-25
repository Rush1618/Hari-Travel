import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { AlertCircle } from 'lucide-react';

export const metadata = {
  title: 'About Us — Hari Holiday Home',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-6">
        <h1 className="text-3xl sm:text-4xl font-bold">About Hari Holiday Home</h1>
        <p className="text-[var(--text-secondary)] leading-relaxed">
          Hari Holiday Home is a travel agency planning domestic and international holidays, customized travel experiences, private luxury villas across India for family get-togethers and celebrations, and cruise holiday enquiries.
        </p>

        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Company commencement year and verified Mumbai office credentials are pending final owner confirmation before production launch.
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          <div className="rounded-xl bg-white border border-[var(--border-default)] p-6">
            <h2 className="font-bold text-lg">What We Plan</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>• Domestic & International Holiday Packages</li>
              <li>• Customized Family, Honeymoon & Group Itineraries</li>
              <li>• Private Luxury Villas, Farmhouses & Holiday Homes</li>
              <li>• Cordelia Cruises & Cruise Holiday Enquiries</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white border border-[var(--border-default)] p-6">
            <h2 className="font-bold text-lg">Our Booking Promise</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>• Transparent itemized quotations before payment</li>
              <li>• Server-verified online payment workflows</li>
              <li>• Confirmed vouchers issued only after supplier confirmation</li>
              <li>• Dedicated consultant support via My Trips</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
