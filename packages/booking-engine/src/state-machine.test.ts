import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { BookingStatus } from '@hhh/shared';
import { canTransitionBookingStatus, formatBookingReference } from './index.js';

describe('Booking State Machine', () => {
  it('blocks direct confirmation after payment without supplier confirmation', () => {
    const res = canTransitionBookingStatus(
      BookingStatus.PAYMENT_VERIFIED,
      BookingStatus.BOOKING_CONFIRMED,
      { hasVerifiedPayment: true, hasSupplierConfirmation: false },
    );
    assert.equal(res.allowed, false);
  });

  it('blocks PAYMENT_VERIFIED without verified payment', () => {
    const res = canTransitionBookingStatus(
      BookingStatus.PAYMENT_PENDING,
      BookingStatus.PAYMENT_VERIFIED,
      { hasVerifiedPayment: false, hasSupplierConfirmation: false },
    );
    assert.equal(res.allowed, false);
  });

  it('allows SUPPLIER_CONFIRMED -> BOOKING_CONFIRMED when supplier confirmation exists', () => {
    const res = canTransitionBookingStatus(
      BookingStatus.SUPPLIER_CONFIRMED,
      BookingStatus.BOOKING_CONFIRMED,
      { hasVerifiedPayment: true, hasSupplierConfirmation: true },
    );
    assert.equal(res.allowed, true);
  });

  it('formats collision-safe booking references', () => {
    assert.equal(formatBookingReference(2026, 42), 'HHH-2026-000042');
  });
});
