import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-auto bg-[#142226] text-stone-300 pt-8 pb-6 sm:pt-10 sm:pb-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-6 pb-6 border-b border-white/10">
        <div className="col-span-2 lg:col-span-1">
          <h3 className="text-white font-semibold text-base">Hari Holiday Home</h3>
          <p className="mt-1.5 text-xs text-stone-400 leading-relaxed max-w-xs">
            Domestic &amp; international holidays, private luxury villas, and Cordelia Cruises across India.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-2">Explore</h4>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/destinations" className="hover:text-white transition-colors">Destinations</Link></li>
            <li><Link href="/packages" className="hover:text-white transition-colors">Holiday packages</Link></li>
            <li><Link href="/villas" className="hover:text-white transition-colors">Luxury villas</Link></li>
            <li><Link href="/cruises/cordelia" className="hover:text-white transition-colors">Cordelia Cruises</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-2">Company</h4>
          <ul className="space-y-1.5 text-xs">
            <li><Link href="/about" className="hover:text-white transition-colors">About us</Link></li>
            <li><Link href="/custom-trip" className="hover:text-white transition-colors">Custom planner</Link></li>
            <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h4 className="text-white font-semibold text-xs uppercase tracking-wider mb-2">Policies &amp; Portals</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs lg:flex-col lg:space-y-0">
            <Link href="/my-trips" className="hover:text-white transition-colors">My Trips</Link>
            <Link href="/agent" className="hover:text-white transition-colors">CRM</Link>
            <Link href="/admin" className="hover:text-white transition-colors">Admin</Link>
            <Link href="/legal/privacy-policy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/legal/refund-policy" className="hover:text-white transition-colors">Refunds</Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-stone-400">
        <p>© {new Date().getFullYear()} Hari Holiday Home</p>
        <p>INR (₹) · Verified-supplier booking</p>
      </div>
    </footer>
  );
}
