import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { TripShortlistProvider } from '@/components/TripShortlistContext';
import { TripCompareBar } from '@/components/TripCompareBar';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hari Holiday Home — Domestic & International Holidays, Villas & Cruises',
  description:
    'Discover customized domestic and international holiday packages, private luxury villas across India, and Cordelia Cruises with Hari Holiday Home.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen antialiased flex flex-col">
        <TripShortlistProvider>
          <ScrollProgressBar />
          {children}
          <TripCompareBar />
        </TripShortlistProvider>
      </body>
    </html>
  );
}
