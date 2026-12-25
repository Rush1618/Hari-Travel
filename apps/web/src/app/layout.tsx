import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hari Holiday Home — Domestic & International Holidays, Villas & Cruises',
  description:
    'Discover customized domestic and international holiday packages, private luxury villas across India, and Cordelia Cruises with Hari Holiday Home.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased flex flex-col">{children}</body>
    </html>
  );
}
