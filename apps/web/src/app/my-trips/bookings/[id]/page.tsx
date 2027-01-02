import { BookingDetailClient } from './BookingDetailClient';

export function generateStaticParams() {
  return [{ id: 'bk-1' }, { id: 'bk-2' }, { id: 'bk-3' }];
}

export default function BookingDetailPage() {
  return <BookingDetailClient />;
}
