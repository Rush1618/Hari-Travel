'use client';

import { useSearchParams } from 'next/navigation';
import { EnquiryForm } from '@/components/EnquiryForm';

export function EnquireClient() {
  const sp = useSearchParams();
  const destination = sp.get('destination') || '';
  const pkg = sp.get('package') || '';

  return (
    <EnquiryForm
      defaultDestination={destination}
      defaultCategory={pkg ? `Package: ${pkg}` : ''}
    />
  );
}
