import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus, BookingType } from '@prisma/client';
import { formatBookingReference } from '@hhh/booking-engine';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class CustomerService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  private async getCustomerProfileOrThrow(userId: string) {
    const profile = await this.prisma.customerProfile.findUnique({
      where: { userId },
      include: { user: { select: { email: true, phone: true } } },
    });
    if (!profile) {
      throw new ForbiddenException('Customer profile not found for this account.');
    }
    return profile;
  }

  async getDashboard(userId: string) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    const [enquiries, quotations, bookings] = await Promise.all([
      this.prisma.lead.findMany({
        where: { OR: [{ customerId: profile.id }, { contactEmail: profile.user.email }] },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      this.prisma.quotation.findMany({
        where: { customerId: profile.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      this.prisma.booking.findMany({
        where: { customerId: profile.id },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

    const paymentsDuePaise = bookings.reduce((sum, b) => sum + Math.max(0, b.balanceAmountPaise), 0);

    return {
      profile: {
        fullName: profile.fullName,
        email: profile.user.email,
        phone: profile.user.phone,
        preferredCity: profile.preferredCity,
      },
      summary: {
        totalEnquiries: enquiries.length,
        pendingQuotations: quotations.filter((q) => q.status === 'SENT' || q.status === 'CUSTOMER_REVIEW').length,
        activeBookings: bookings.filter((b) => !['COMPLETED', 'REFUNDED', 'REJECTED', 'EXPIRED'].includes(b.status)).length,
        paymentsDuePaise,
      },
      recentEnquiries: enquiries,
      recentQuotations: quotations,
      recentBookings: bookings,
    };
  }

  async listEnquiries(userId: string) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    return this.prisma.lead.findMany({
      where: { OR: [{ customerId: profile.id }, { contactEmail: profile.user.email }] },
      orderBy: { createdAt: 'desc' },
    });
  }

  async listQuotations(userId: string) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    return this.prisma.quotation.findMany({
      where: { customerId: profile.id },
      include: { items: true, lead: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async respondToQuotation(
    userId: string,
    quotationId: string,
    decision: 'ACCEPT' | 'REQUEST_MODIFICATION',
    note?: string,
  ) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    const quote = await this.prisma.quotation.findUnique({
      where: { id: quotationId },
      include: { lead: true, booking: true },
    });
    if (!quote) throw new NotFoundException('Quotation not found.');
    if (quote.customerId !== profile.id) {
      throw new ForbiddenException('You do not have access to this quotation.');
    }

    if (decision === 'REQUEST_MODIFICATION') {
      const updated = await this.prisma.quotation.update({
        where: { id: quote.id },
        data: { status: 'MODIFICATION_REQUESTED' },
      });
      await this.auditService.log({
        userId,
        action: 'QUOTATION_MODIFICATION_REQUESTED',
        resource: 'Quotation',
        resourceId: quote.id,
        metadata: { note },
      });
      return updated;
    }

    if (quote.booking) {
      return quote.booking;
    }

    const result = await this.prisma.$transaction(async (tx) => {
      await tx.quotation.update({
        where: { id: quote.id },
        data: { status: 'ACCEPTED' },
      });

      const count = await tx.booking.count();
      const bookingRef = formatBookingReference(new Date().getFullYear(), count + 1);

      return tx.booking.create({
        data: {
          bookingRef,
          customerId: profile.id,
          quotationId: quote.id,
          assignedEmployeeId: quote.employeeId,
          bookingType: BookingType.CUSTOM_TRIP,
          status: BookingStatus.AWAITING_PAYMENT,
          totalAmountPaise: quote.grandTotalPaise,
          paidAmountPaise: 0,
          balanceAmountPaise: quote.grandTotalPaise,
          currency: quote.currency,
          statusHistory: {
            create: {
              fromStatus: BookingStatus.QUOTE_ACCEPTED,
              toStatus: BookingStatus.AWAITING_PAYMENT,
              changedByUserId: userId,
              reason: 'Customer accepted quotation',
            },
          },
        },
      });
    });

    await this.auditService.log({
      userId,
      action: 'QUOTATION_ACCEPTED_BOOKING_CREATED',
      resource: 'Booking',
      resourceId: result.id,
      metadata: { bookingRef: result.bookingRef, quotationId: quote.id },
    });

    return result;
  }

  async listBookings(userId: string) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    return this.prisma.booking.findMany({
      where: { customerId: profile.id },
      include: { quotation: true, paymentOrders: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getBookingDetail(userId: string, bookingId: string) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        quotation: { include: { items: true, lead: true } },
        statusHistory: { orderBy: { createdAt: 'asc' } },
        supplierReservations: true,
        paymentOrders: { orderBy: { createdAt: 'desc' } },
      },
    });
    if (!booking) throw new NotFoundException('Booking not found.');
    if (booking.customerId !== profile.id) {
      throw new ForbiddenException('You do not have access to this booking.');
    }
    return booking;
  }

  async requestCancellation(userId: string, bookingId: string, reason: string) {
    if (!reason?.trim()) throw new BadRequestException('Cancellation reason is required.');
    const booking = await this.getBookingDetail(userId, bookingId);
    if (['COMPLETED', 'REFUNDED', 'REJECTED', 'EXPIRED', 'CANCELLATION_REQUESTED'].includes(booking.status)) {
      throw new BadRequestException(`Cannot request cancellation from status ${booking.status}.`);
    }

    const updated = await this.prisma.booking.update({
      where: { id: booking.id },
      data: {
        status: BookingStatus.CANCELLATION_REQUESTED,
        statusHistory: {
          create: {
            fromStatus: booking.status,
            toStatus: BookingStatus.CANCELLATION_REQUESTED,
            changedByUserId: userId,
            reason,
          },
        },
      },
    });

    await this.auditService.log({
      userId,
      action: 'BOOKING_CANCELLATION_REQUESTED',
      resource: 'Booking',
      resourceId: booking.id,
      metadata: { reason },
    });

    return updated;
  }

  async updateProfile(userId: string, data: { fullName?: string; preferredCity?: string; phone?: string }) {
    const profile = await this.getCustomerProfileOrThrow(userId);
    const [updatedProfile] = await this.prisma.$transaction([
      this.prisma.customerProfile.update({
        where: { id: profile.id },
        data: {
          ...(data.fullName ? { fullName: data.fullName.trim() } : {}),
          ...(data.preferredCity !== undefined ? { preferredCity: data.preferredCity.trim() || null } : {}),
        },
      }),
      ...(data.phone
        ? [this.prisma.user.update({ where: { id: userId }, data: { phone: data.phone.trim() } })]
        : []),
    ]);

    await this.auditService.log({
      userId,
      action: 'CUSTOMER_PROFILE_UPDATED',
      resource: 'CustomerProfile',
      resourceId: profile.id,
    });

    return updatedProfile;
  }
}
