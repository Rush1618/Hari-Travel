import { BookingStatus } from '@hhh/shared';

/**
 * Allowed state transitions for the 24-state booking lifecycle.
 * Enforces business rules:
 * - Payment verification never auto-confirms a booking without supplier confirmation.
 * - Cancellation/refund requires explicit approval & refund processing states.
 */
export const ALLOWED_BOOKING_TRANSITIONS: Record<BookingStatus, readonly BookingStatus[]> = {
  [BookingStatus.NEW_ENQUIRY]: [BookingStatus.LEAD_CREATED, BookingStatus.REJECTED],
  [BookingStatus.LEAD_CREATED]: [BookingStatus.CONTACTED, BookingStatus.REJECTED],
  [BookingStatus.CONTACTED]: [BookingStatus.REQUIREMENTS_PENDING, BookingStatus.QUOTE_PREPARATION, BookingStatus.REJECTED],
  [BookingStatus.REQUIREMENTS_PENDING]: [BookingStatus.QUOTE_PREPARATION, BookingStatus.EXPIRED, BookingStatus.REJECTED],
  [BookingStatus.QUOTE_PREPARATION]: [BookingStatus.QUOTE_SENT, BookingStatus.REJECTED],
  [BookingStatus.QUOTE_SENT]: [BookingStatus.CUSTOMER_REVIEW, BookingStatus.QUOTE_ACCEPTED, BookingStatus.EXPIRED],
  [BookingStatus.CUSTOMER_REVIEW]: [BookingStatus.MODIFICATION_REQUESTED, BookingStatus.QUOTE_ACCEPTED, BookingStatus.EXPIRED, BookingStatus.REJECTED],
  [BookingStatus.MODIFICATION_REQUESTED]: [BookingStatus.QUOTE_PREPARATION, BookingStatus.REJECTED],
  [BookingStatus.QUOTE_ACCEPTED]: [BookingStatus.AWAITING_PAYMENT, BookingStatus.REJECTED],
  [BookingStatus.AWAITING_PAYMENT]: [BookingStatus.PAYMENT_PENDING, BookingStatus.EXPIRED, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.PAYMENT_PENDING]: [BookingStatus.PAYMENT_VERIFIED, BookingStatus.AWAITING_PAYMENT, BookingStatus.REJECTED],
  [BookingStatus.PAYMENT_VERIFIED]: [BookingStatus.SUPPLIER_CONFIRMATION_PENDING, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.SUPPLIER_CONFIRMATION_PENDING]: [BookingStatus.SUPPLIER_CONFIRMED, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.SUPPLIER_CONFIRMED]: [BookingStatus.BOOKING_CONFIRMED, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.BOOKING_CONFIRMED]: [BookingStatus.TRAVEL_DOCUMENTS_READY, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.TRAVEL_DOCUMENTS_READY]: [BookingStatus.TRAVEL_IN_PROGRESS, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.TRAVEL_IN_PROGRESS]: [BookingStatus.COMPLETED, BookingStatus.CANCELLATION_REQUESTED],
  [BookingStatus.COMPLETED]: [],
  [BookingStatus.CANCELLATION_REQUESTED]: [BookingStatus.CANCELLATION_APPROVED, BookingStatus.REJECTED],
  [BookingStatus.CANCELLATION_APPROVED]: [BookingStatus.REFUND_PROCESSING, BookingStatus.REFUNDED],
  [BookingStatus.REFUND_PROCESSING]: [BookingStatus.REFUNDED],
  [BookingStatus.REFUNDED]: [],
  [BookingStatus.REJECTED]: [],
  [BookingStatus.EXPIRED]: [],
};

export interface TransitionContext {
  hasVerifiedPayment: boolean;
  hasSupplierConfirmation: boolean;
}

export function canTransitionBookingStatus(
  from: BookingStatus,
  to: BookingStatus,
  ctx: TransitionContext = { hasVerifiedPayment: false, hasSupplierConfirmation: false },
): { allowed: boolean; reason?: string } {
  const allowedTargets = ALLOWED_BOOKING_TRANSITIONS[from] ?? [];
  if (!allowedTargets.includes(to)) {
    return { allowed: false, reason: `Transition from ${from} to ${to} is not permitted.` };
  }

  if (to === BookingStatus.PAYMENT_VERIFIED && !ctx.hasVerifiedPayment) {
    return { allowed: false, reason: 'Cannot transition to PAYMENT_VERIFIED without server-verified payment.' };
  }

  if (to === BookingStatus.BOOKING_CONFIRMED && !ctx.hasSupplierConfirmation) {
    return { allowed: false, reason: 'Cannot confirm booking without a verified supplier confirmation.' };
  }

  return { allowed: true };
}

export function formatBookingReference(year: number, sequenceNumber: number): string {
  const padded = String(sequenceNumber).padStart(6, '0');
  return `HHH-${year}-${padded}`;
}
