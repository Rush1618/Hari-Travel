import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto bg-[#142226] text-stone-300 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-white/10">
        <div>
          <h3 className="text-white font-bold text-lg">Hari Holiday Home</h3>
          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            Customized domestic and international holiday planning, private luxury villas across India, and cruise holiday assistance.
          </p>
          <p className="mt-3 text-xs text-amber-300/90 flex items-start gap-1.5">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Office address, contact numbers, and package pricing await final owner verification before live launch.</span>
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Destinations & Holidays</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/destinations/domestic" className="hover:text-white">Domestic Holidays</Link></li>
            <li><Link href="/destinations/international" className="hover:text-white">International Holidays</Link></li>
            <li><Link href="/packages" className="hover:text-white">Holiday Packages</Link></li>
            <li><Link href="/villas" className="hover:text-white">Luxury Villas & Stays</Link></li>
            <li><Link href="/farmhouses" className="hover:text-white">Farmhouses & Group Stays</Link></li>
            <li><Link href="/cruises/cordelia" className="hover:text-white">Cordelia Cruises</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Company & Portals</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About Us</Link></li>
            <li><Link href="/custom-trip" className="hover:text-white">Custom Trip Planner</Link></li>
            <li><Link href="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact Us</Link></li>
            <li><Link href="/my-trips" className="hover:text-white">My Trips Portal</Link></li>
            <li><Link href="/agent" className="hover:text-white">Employee CRM</Link></li>
            <li><Link href="/admin" className="hover:text-white">Admin Console</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-sm mb-3">Policies & Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/legal/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/legal/terms" className="hover:text-white">Terms & Conditions</Link></li>
            <li><Link href="/legal/cancellation-policy" className="hover:text-white">Cancellation Policy</Link></li>
            <li><Link href="/legal/refund-policy" className="hover:text-white">Refund Policy</Link></li>
            <li><Link href="/support" className="hover:text-white">Customer Support</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
        <p>© {new Date().getFullYear()} Hari Holiday Home. All rights reserved.</p>
        <p>Currency: INR (₹) • Enquiry-based & verified-supplier booking workflow</p>
      </div>
    </footer>
  );
}
