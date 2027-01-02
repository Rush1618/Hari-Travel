const STATUS_MAP: Record<string, { label: string; classes: string }> = {
  NEW_ENQUIRY: { label: 'New enquiry', classes: 'bg-blue-50 text-blue-800 border-blue-200' },
  QUOTE_SENT: { label: 'Quote sent', classes: 'bg-amber-50 text-amber-800 border-amber-200' },
  AWAITING_PAYMENT: { label: 'Awaiting payment', classes: 'bg-amber-50 text-amber-800 border-amber-200' },
  PAYMENT_PENDING: { label: 'Payment pending', classes: 'bg-amber-50 text-amber-800 border-amber-200' },
  PAYMENT_VERIFIED: { label: 'Payment verified', classes: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  SUPPLIER_CONFIRMATION_PENDING: {
    label: 'Awaiting supplier confirmation',
    classes: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  SUPPLIER_CONFIRMED: { label: 'Supplier confirmed', classes: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  BOOKING_CONFIRMED: { label: 'Booking confirmed', classes: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  CANCELLATION_REQUESTED: { label: 'Cancellation requested', classes: 'bg-red-50 text-red-800 border-red-200' },
  REFUNDED: { label: 'Refunded', classes: 'bg-slate-100 text-slate-700 border-slate-200' },
};

export function PortalStatusBadge({ status }: { status: string }) {
  const mapped = STATUS_MAP[status] ?? {
    label: status.replaceAll('_', ' ').toLowerCase(),
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${mapped.classes}`}>
      {mapped.label}
    </span>
  );
}
