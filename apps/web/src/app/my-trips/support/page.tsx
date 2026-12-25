'use client';

import { CustomerShell } from '@/components/CustomerShell';
import { EnquiryForm } from '@/components/EnquiryForm';

export default function MySupportPage() {
  return (
    <CustomerShell title="Customer support">
      <EnquiryForm
        title="Contact travel support"
        subtitle="Submit a trip modification, support query, or grievance for your assigned consultant."
      />
    </CustomerShell>
  );
}
