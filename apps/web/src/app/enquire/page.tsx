import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata = {
  title: 'Enquire Now — Hari Holiday Home',
};

export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; package?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <EnquiryForm
          defaultDestination={sp.destination || ''}
          defaultCategory={sp.package ? `Package: ${sp.package}` : ''}
        />
      </main>
      <Footer />
    </div>
  );
}
