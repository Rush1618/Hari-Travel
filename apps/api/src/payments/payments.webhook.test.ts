import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';
import { UnauthorizedException } from '@nestjs/common';
import { createHmac } from 'crypto';
import { PaymentsService } from './payments.service';

describe('PaymentsService Webhook Signature Verification', () => {
  it('rejects invalid HMAC webhook signatures with UnauthorizedException', async () => {
    const fakePrisma = {} as any;
    const fakeAudit = {} as any;
    const service = new PaymentsService(fakePrisma, fakeAudit);

    await assert.rejects(
      () =>
        service.verifyWebhook(
          JSON.stringify({ gatewayOrderId: 'ORD-1', status: 'CAPTURED' }),
          'invalid-hmac-signature',
          'ORD-1',
          'CAPTURED',
        ),
      UnauthorizedException,
    );
  });

  it('accepts valid HMAC webhook signature and handles idempotent captured order', async () => {
    const payload = JSON.stringify({ gatewayOrderId: 'ORD-1', status: 'CAPTURED' });
    const sig = createHmac('sha256', 'sandbox-webhook-secret').update(payload).digest('hex');
    const fakePrisma = {
      paymentOrder: {
        findFirst: async () => ({ id: 'po-1', gatewayOrderId: 'ORD-1', status: 'CAPTURED', booking: {} }),
      },
    } as any;
    const fakeAudit = {} as any;
    const service = new PaymentsService(fakePrisma, fakeAudit);

    const res = await service.verifyWebhook(payload, sig, 'ORD-1', 'CAPTURED');
    assert.equal((res as any).idempotent, true);
  });
});
