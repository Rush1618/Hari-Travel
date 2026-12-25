import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Frequently Asked Questions — Hari Holiday Home',
};

const FAQS = [
  {
    q: 'How does the enquiry and booking process work?',
    a: 'Submit an enquiry with your destination, preferred dates, and group size. You receive a reference number immediately, and a travel consultant prepares an itemized quotation for your review in My Trips before any payment is requested.',
  },
  {
    q: 'Are prices shown on draft packages final?',
    a: 'Draft or unverified packages show "Custom Quote" until pricing, dates, and inclusions are confirmed by the business owner and matched to live supplier availability.',
  },
  {
    q: 'When is my booking officially confirmed?',
    a: 'After your online payment is verified by our backend, our operations team secures supplier confirmation (hotels, transport, villas, or cruise). Your booking moves to Booking Confirmed and vouchers become available once supplier confirmation is recorded.',
  },
  {
    q: 'Can I book private villas for family celebrations?',
    a: 'Yes. Submit your occasion, guest count, and dates via our Villas or Farmhouses page. Event permissions and property rules are always confirmed with the property owner prior to booking.',
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold">Frequently Asked Questions</h1>
        <div className="mt-8 space-y-4">
          {FAQS.map((item) => (
            <div key={item.q} className="rounded-xl bg-white border border-[var(--border-default)] p-6">
              <h2 className="font-bold text-lg text-[var(--text-primary)]">{item.q}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
