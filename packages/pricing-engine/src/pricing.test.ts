import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuotationTotals, calculateRefundAmount } from './index.js';

describe('Pricing Engine', () => {
  it('calculates subtotal, discount, tax, deposit, and balance accurately in paise', () => {
    const result = calculateQuotationTotals({
      items: [
        { description: 'Kerala 5N Package', unitPricePaise: 2500000, quantity: 2, taxRateBps: 500 },
      ],
      discountPaise: 500000,
      depositPercentageBps: 3000,
    });

    assert.equal(result.subtotalPaise, 5000000);
    assert.equal(result.discountPaise, 500000);
    assert.equal(result.taxTotalPaise, 225000);
    assert.equal(result.grandTotalPaise, 4725000);
    assert.equal(result.depositPaise, 1417500);
    assert.equal(result.balancePaise, 3307500);
  });

  it('caps refund at zero when fees exceed paid amount', () => {
    assert.equal(calculateRefundAmount(100000, 80000, 30000), 0);
    assert.equal(calculateRefundAmount(100000, 20000, 5000), 75000);
  });
});
