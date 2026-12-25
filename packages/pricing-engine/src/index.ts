export interface QuoteLineItem {
  description: string;
  unitPricePaise: number;
  quantity: number;
  taxRateBps?: number; // basis points, e.g. 500 = 5%
}

export interface QuoteCalculationInput {
  items: QuoteLineItem[];
  discountPaise?: number;
  depositPercentageBps?: number; // e.g. 2500 = 25%
}

export interface QuoteCalculationResult {
  subtotalPaise: number;
  discountPaise: number;
  taxTotalPaise: number;
  grandTotalPaise: number;
  depositPaise: number;
  balancePaise: number;
}

/**
 * Calculates quotation financials in integer paise to avoid floating-point rounding drift.
 */
export function calculateQuotationTotals(input: QuoteCalculationInput): QuoteCalculationResult {
  if (!Array.isArray(input.items) || input.items.length === 0) {
    throw new Error('Quotation must contain at least one line item.');
  }

  let subtotalPaise = 0;
  let rawTaxPaise = 0;

  for (const item of input.items) {
    if (item.unitPricePaise < 0 || item.quantity <= 0) {
      throw new Error(`Invalid line item values for "${item.description}".`);
    }
    const lineTotal = item.unitPricePaise * item.quantity;
    subtotalPaise += lineTotal;
    const rateBps = item.taxRateBps ?? 0;
    rawTaxPaise += Math.round((lineTotal * rateBps) / 10000);
  }

  const discountPaise = Math.max(0, Math.min(input.discountPaise ?? 0, subtotalPaise));
  const discountRatio = subtotalPaise > 0 ? (subtotalPaise - discountPaise) / subtotalPaise : 1;
  const taxTotalPaise = Math.round(rawTaxPaise * discountRatio);
  const grandTotalPaise = subtotalPaise - discountPaise + taxTotalPaise;

  const depositBps = input.depositPercentageBps ?? 10000;
  const depositPaise = Math.round((grandTotalPaise * depositBps) / 10000);
  const balancePaise = grandTotalPaise - depositPaise;

  return {
    subtotalPaise,
    discountPaise,
    taxTotalPaise,
    grandTotalPaise,
    depositPaise,
    balancePaise,
  };
}

export function calculateRefundAmount(
  paidPaise: number,
  supplierCancellationFeePaise: number,
  processingFeePaise: number,
): number {
  if (paidPaise < 0 || supplierCancellationFeePaise < 0 || processingFeePaise < 0) {
    throw new Error('Refund calculation inputs cannot be negative.');
  }
  return Math.max(0, paidPaise - supplierCancellationFeePaise - processingFeePaise);
}
