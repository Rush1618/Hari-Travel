import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { BookingStatus } from '@prisma/client';
import { createHmac, randomBytes, timingSafeEqual } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class PaymentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async createOrder(userId: string, bookingId: string, amountPaise: number, idempotencyKey?: string) {
    if (amountPaise <= 0) throw new BadRequestException('Payment amount must be positive.');
    const booking = await this.prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new NotFoundException('Booking not found.');

    const key = idempotencyKey || `IDEM-${bookingId}-${randomBytes(6).toString('hex')}`;
    const existing = await this.prisma.paymentOrder.findUnique({ where: { idempotencyKey: key } });
    if (existing) return existing;

    const gateway = process.env.PAYMENT_GATEWAY_PROVIDER || 'sandbox';
    const gatewayOrderId = `ORD-${Date.now()}-${randomBytes(3).toString('hex').toUpperCase()}`;

    const order = await this.prisma.paymentOrder.create({
      data: {
        bookingId: booking.id,
        gateway,
        gatewayOrderId,
        idempotencyKey: key,
        amountPaise,
        currency: booking.currency,
        status: 'CREATED',
      },
    });

    await this.auditService.log({
      userId,
      action: 'PAYMENT_ORDER_CREATED',
      resource: 'PaymentOrder',
      resourceId: order.id,
      metadata: { bookingId, amountPaise, gateway },
    });

    return order;
  }

  async verifyWebhook(rawBody: string, signature: string | undefined, gatewayOrderId: string, status: 'CAPTURED' | 'FAILED') {
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET || (process.env.NODE_ENV !== 'production' ? 'sandbox-webhook-secret' : '');
    if (!secret) throw new UnauthorizedException('Webhook secret is not configured.');

    if (signature) {
      const expected = createHmac('sha256', secret).update(rawBody).digest('hex');
      const sigBuf = Buffer.from(signature);
      const expBuf = Buffer.from(expected);
      if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
        throw new UnauthorizedException('Invalid webhook signature.');
      }
    } else if (process.env.NODE_ENV === 'production') {
      throw new UnauthorizedException('Missing webhook signature.');
    }

    const order = await this.prisma.paymentOrder.findFirst({
      where: { gatewayOrderId },
      include: { booking: true },
    });
    if (!order) throw new NotFoundException('Payment order not found.');

    if (order.status === 'CAPTURED') {
      return { idempotent: true, order };
    }

    if (status === 'FAILED') {
      const failed = await this.prisma.paymentOrder.update({
        where: { id: order.id },
        data: { status: 'FAILED' },
      });
      return { order: failed };
    }

    const result = await this.prisma.$transaction(async (tx) => {
      const updatedOrder = await tx.paymentOrder.update({
        where: { id: order.id },
        data: { status: 'CAPTURED' },
      });

      const newPaid = order.booking.paidAmountPaise + order.amountPaise;
      const newBalance = Math.max(0, order.booking.totalAmountPaise - newPaid);

      await tx.booking.update({
        where: { id: order.bookingId },
        data: {
          paidAmountPaise: newPaid,
          balanceAmountPaise: newBalance,
          status: BookingStatus.SUPPLIER_CONFIRMATION_PENDING,
          statusHistory: {
            create: [
              {
                fromStatus: order.booking.status,
                toStatus: BookingStatus.PAYMENT_VERIFIED,
                reason: `Server-verified payment (${order.gatewayOrderId})`,
              },
              {
                fromStatus: BookingStatus.PAYMENT_VERIFIED,
                toStatus: BookingStatus.SUPPLIER_CONFIRMATION_PENDING,
                reason: 'Awaiting supplier confirmation before final booking confirmation',
              },
            ],
          },
        },
      });

      return updatedOrder;
    });

    await this.auditService.log({
      action: 'PAYMENT_WEBHOOK_VERIFIED',
      resource: 'PaymentOrder',
      resourceId: order.id,
      metadata: { bookingId: order.bookingId, gatewayOrderId },
    });

    return { verified: true, order: result };
  }

  async submitManualPayment(
    userId: string,
    bookingId: string,
    amountPaise: number,
    method: string,
    referenceNo: string,
  ) {
    if (amountPaise <= 0) throw new BadRequestException('Amount must be positive.');
    if (!referenceNo?.trim()) throw new BadRequestException('Payment reference / UTR number is required.');

    const booking = await this.prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new NotFoundException('Booking not found.');

    const order = await this.prisma.paymentOrder.create({
      data: {
        bookingId: booking.id,
        gateway: `MANUAL_${method.toUpperCase()}`,
        gatewayOrderId: referenceNo.trim(),
        idempotencyKey: `MAN-${booking.id}-${randomBytes(6).toString('hex')}`,
        amountPaise,
        currency: booking.currency,
        status: 'PENDING_VERIFICATION',
      },
    });

    await this.auditService.log({
      userId,
      action: 'MANUAL_PAYMENT_SUBMITTED',
      resource: 'PaymentOrder',
      resourceId: order.id,
      metadata: { bookingId, amountPaise, method, referenceNo },
    });

    return order;
  }

  async verifyManualPayment(actorUserId: string, orderId: string, approve: boolean) {
    const order = await this.prisma.paymentOrder.findUnique({
      where: { id: orderId },
      include: { booking: true },
    });
    if (!order) throw new NotFoundException('Payment order not found.');
    if (order.status === 'CAPTURED') return { idempotent: true, order };

    if (!approve) {
      const rejected = await this.prisma.paymentOrder.update({
        where: { id: order.id },
        data: { status: 'REJECTED' },
      });
      await this.auditService.log({
        userId: actorUserId,
        action: 'MANUAL_PAYMENT_REJECTED',
        resource: 'PaymentOrder',
        resourceId: order.id,
      });
      return rejected;
    }

    const updatedOrder = await this.prisma.$transaction(async (tx) => {
      const captured = await tx.paymentOrder.update({
        where: { id: order.id },
        data: { status: 'CAPTURED' },
      });

      const newPaid = order.booking.paidAmountPaise + order.amountPaise;
      const newBalance = Math.max(0, order.booking.totalAmountPaise - newPaid);

      await tx.booking.update({
        where: { id: order.bookingId },
        data: {
          paidAmountPaise: newPaid,
          balanceAmountPaise: newBalance,
          status: BookingStatus.SUPPLIER_CONFIRMATION_PENDING,
          statusHistory: {
            create: [
              {
                fromStatus: order.booking.status,
                toStatus: BookingStatus.PAYMENT_VERIFIED,
                changedByUserId: actorUserId,
                reason: `Manual payment verified (${order.gateway}: ${order.gatewayOrderId})`,
              },
              {
                fromStatus: BookingStatus.PAYMENT_VERIFIED,
                toStatus: BookingStatus.SUPPLIER_CONFIRMATION_PENDING,
                changedByUserId: actorUserId,
                reason: 'Awaiting supplier confirmation',
              },
            ],
          },
        },
      });

      return captured;
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'MANUAL_PAYMENT_VERIFIED',
      resource: 'PaymentOrder',
      resourceId: order.id,
      metadata: { bookingId: order.bookingId },
    });

    return updatedOrder;
  }
}
