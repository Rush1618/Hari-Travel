import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { BookingStatus, RoleCode } from '@prisma/client';
import { randomBytes } from 'crypto';
import { BookingStatus as SharedBookingStatus } from '@hhh/shared';
import { canTransitionBookingStatus } from '@hhh/booking-engine';
import { calculateQuotationTotals, QuoteLineItem } from '@hhh/pricing-engine';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class CrmService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  private async getEmployeeOrThrow(userId: string) {
    const emp = await this.prisma.employeeProfile.findUnique({ where: { userId } });
    if (!emp || !emp.isActive) {
      throw new ForbiddenException('Active employee profile required.');
    }
    return emp;
  }

  private isManager(roles: RoleCode[]) {
    return roles.includes(RoleCode.SUPER_ADMIN) || roles.includes(RoleCode.BUSINESS_MANAGER);
  }

  async getOverview(userId: string, roles: RoleCode[]) {
    const emp = await this.getEmployeeOrThrow(userId);
    const leadScope = this.isManager(roles)
      ? {}
      : { OR: [{ assignedEmployeeId: emp.id }, { assignedEmployeeId: null }] };
    const bookingScope = this.isManager(roles) ? {} : { assignedEmployeeId: emp.id };

    const [
      totalEnquiries,
      newLeads,
      quotesSent,
      awaitingPayment,
      supplierPending,
      confirmedBookings,
      cancellationRequests,
    ] = await Promise.all([
      this.prisma.lead.count({ where: leadScope }),
      this.prisma.lead.count({ where: { ...leadScope, status: 'NEW_ENQUIRY' } }),
      this.prisma.quotation.count({ where: { ...(this.isManager(roles) ? {} : { employeeId: emp.id }), status: 'SENT' } }),
      this.prisma.booking.count({ where: { ...bookingScope, status: BookingStatus.AWAITING_PAYMENT } }),
      this.prisma.booking.count({ where: { ...bookingScope, status: BookingStatus.SUPPLIER_CONFIRMATION_PENDING } }),
      this.prisma.booking.count({ where: { ...bookingScope, status: BookingStatus.BOOKING_CONFIRMED } }),
      this.prisma.booking.count({ where: { ...bookingScope, status: BookingStatus.CANCELLATION_REQUESTED } }),
    ]);

    return {
      employee: { id: emp.id, fullName: emp.fullName, employeeCode: emp.employeeCode },
      metrics: {
        totalEnquiries,
        newLeads,
        quotesSent,
        awaitingPayment,
        supplierPending,
        confirmedBookings,
        cancellationRequests,
      },
    };
  }

  async listLeads(userId: string, roles: RoleCode[], q?: string, status?: string) {
    const emp = await this.getEmployeeOrThrow(userId);
    const scopeWhere = this.isManager(roles)
      ? {}
      : { OR: [{ assignedEmployeeId: emp.id }, { assignedEmployeeId: null }] };

    return this.prisma.lead.findMany({
      where: {
        ...scopeWhere,
        ...(status ? { status } : {}),
        ...(q?.trim()
          ? {
              OR: [
                { contactName: { contains: q.trim(), mode: 'insensitive' } },
                { destinationText: { contains: q.trim(), mode: 'insensitive' } },
                { referenceNo: { contains: q.trim(), mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      include: { assignedEmployee: { select: { id: true, fullName: true, employeeCode: true } } },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  async claimOrUpdateLeadStatus(userId: string, roles: RoleCode[], leadId: string, status: string) {
    const emp = await this.getEmployeeOrThrow(userId);
    const lead = await this.prisma.lead.findUnique({ where: { id: leadId } });
    if (!lead) throw new NotFoundException('Lead not found.');

    if (!this.isManager(roles) && lead.assignedEmployeeId && lead.assignedEmployeeId !== emp.id) {
      await this.auditService.log({
        userId,
        action: 'UNAUTHORIZED_LEAD_ACCESS_ATTEMPT',
        resource: 'Lead',
        resourceId: leadId,
      });
      throw new ForbiddenException('This lead is assigned to another consultant.');
    }

    const updated = await this.prisma.lead.update({
      where: { id: leadId },
      data: {
        status,
        assignedEmployeeId: lead.assignedEmployeeId ?? emp.id,
      },
    });

    await this.auditService.log({
      userId,
      action: 'LEAD_UPDATED',
      resource: 'Lead',
      resourceId: leadId,
      metadata: { status },
    });

    return updated;
  }

  async listQuotations(userId: string, roles: RoleCode[]) {
    const emp = await this.getEmployeeOrThrow(userId);
    return this.prisma.quotation.findMany({
      where: this.isManager(roles) ? {} : { employeeId: emp.id },
      include: { lead: true, items: true },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  async createQuotation(
    userId: string,
    roles: RoleCode[],
    input: {
      leadId: string;
      validUntil: string;
      items: QuoteLineItem[];
      discountPaise?: number;
      depositPercentageBps?: number;
    },
  ) {
    const emp = await this.getEmployeeOrThrow(userId);
    const lead = await this.prisma.lead.findUnique({ where: { id: input.leadId } });
    if (!lead) throw new NotFoundException('Lead not found.');

    if (!this.isManager(roles) && lead.assignedEmployeeId && lead.assignedEmployeeId !== emp.id) {
      throw new ForbiddenException('Cannot create quotation for a lead assigned to another consultant.');
    }

    const totals = calculateQuotationTotals({
      items: input.items,
      discountPaise: input.discountPaise,
      depositPercentageBps: input.depositPercentageBps,
    });

    const quoteNumber = `QT-${new Date().getFullYear()}-${randomBytes(3).toString('hex').toUpperCase()}`;

    const quotation = await this.prisma.$transaction(async (tx) => {
      const created = await tx.quotation.create({
        data: {
          quoteNumber,
          leadId: lead.id,
          customerId: lead.customerId,
          employeeId: emp.id,
          validUntil: new Date(input.validUntil),
          subtotalPaise: totals.subtotalPaise,
          discountPaise: totals.discountPaise,
          taxPaise: totals.taxTotalPaise,
          grandTotalPaise: totals.grandTotalPaise,
          depositPaise: totals.depositPaise,
          status: 'DRAFT',
          items: {
            create: input.items.map((item) => ({
              description: item.description,
              unitPricePaise: item.unitPricePaise,
              quantity: item.quantity,
              taxRateBps: item.taxRateBps ?? 0,
            })),
          },
        },
        include: { items: true },
      });

      await tx.lead.update({
        where: { id: lead.id },
        data: { status: 'QUOTE_PREPARATION', assignedEmployeeId: lead.assignedEmployeeId ?? emp.id },
      });

      return created;
    });

    await this.auditService.log({
      userId,
      action: 'QUOTATION_CREATED',
      resource: 'Quotation',
      resourceId: quotation.id,
      metadata: { quoteNumber, grandTotalPaise: totals.grandTotalPaise },
    });

    return quotation;
  }

  async sendQuotation(userId: string, roles: RoleCode[], quotationId: string) {
    const emp = await this.getEmployeeOrThrow(userId);
    const quote = await this.prisma.quotation.findUnique({ where: { id: quotationId } });
    if (!quote) throw new NotFoundException('Quotation not found.');
    if (!this.isManager(roles) && quote.employeeId !== emp.id) {
      throw new ForbiddenException('You do not own this quotation.');
    }

    const [updated] = await this.prisma.$transaction([
      this.prisma.quotation.update({ where: { id: quotationId }, data: { status: 'SENT' } }),
      this.prisma.lead.update({ where: { id: quote.leadId }, data: { status: 'QUOTE_SENT' } }),
    ]);

    await this.auditService.log({
      userId,
      action: 'QUOTATION_SENT',
      resource: 'Quotation',
      resourceId: quotationId,
    });

    return updated;
  }

  async listBookings(userId: string, roles: RoleCode[]) {
    const emp = await this.getEmployeeOrThrow(userId);
    return this.prisma.booking.findMany({
      where: this.isManager(roles) || roles.includes(RoleCode.BOOKING_OPERATIONS) ? {} : { assignedEmployeeId: emp.id },
      include: {
        customer: { select: { fullName: true } },
        supplierReservations: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  async recordSupplierConfirmation(
    userId: string,
    bookingId: string,
    input: { supplierName: string; confirmationRef: string },
  ) {
    if (!input.supplierName?.trim() || !input.confirmationRef?.trim()) {
      throw new BadRequestException('Supplier name and confirmation reference are required.');
    }

    const booking = await this.prisma.booking.findUnique({ where: { id: bookingId } });
    if (!booking) throw new NotFoundException('Booking not found.');

    const created = await this.prisma.$transaction(async (tx) => {
      const res = await tx.supplierReservation.create({
        data: {
          bookingId: booking.id,
          supplierName: input.supplierName.trim(),
          confirmationRef: input.confirmationRef.trim(),
          confirmedByUserId: userId,
        },
      });

      if (booking.status === BookingStatus.SUPPLIER_CONFIRMATION_PENDING) {
        await tx.booking.update({
          where: { id: booking.id },
          data: {
            status: BookingStatus.SUPPLIER_CONFIRMED,
            statusHistory: {
              create: {
                fromStatus: booking.status,
                toStatus: BookingStatus.SUPPLIER_CONFIRMED,
                changedByUserId: userId,
                reason: `Supplier confirmed (${input.supplierName}: ${input.confirmationRef})`,
              },
            },
          },
        });
      }
      return res;
    });

    await this.auditService.log({
      userId,
      action: 'SUPPLIER_CONFIRMATION_RECORDED',
      resource: 'Booking',
      resourceId: booking.id,
      metadata: input,
    });

    return created;
  }

  async transitionBookingStatus(
    userId: string,
    roles: RoleCode[],
    bookingId: string,
    toStatus: BookingStatus,
    reason?: string,
  ) {
    const emp = await this.getEmployeeOrThrow(userId);
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: { supplierReservations: true, paymentOrders: true },
    });
    if (!booking) throw new NotFoundException('Booking not found.');

    if (
      !this.isManager(roles) &&
      !roles.includes(RoleCode.BOOKING_OPERATIONS) &&
      booking.assignedEmployeeId !== emp.id
    ) {
      throw new ForbiddenException('You do not have permission to update this booking.');
    }

    const check = canTransitionBookingStatus(
      booking.status as unknown as SharedBookingStatus,
      toStatus as unknown as SharedBookingStatus,
      {
        hasVerifiedPayment: booking.paidAmountPaise > 0,
        hasSupplierConfirmation: booking.supplierReservations.length > 0,
      },
    );

    if (!check.allowed) {
      throw new BadRequestException(check.reason);
    }

    const updated = await this.prisma.booking.update({
      where: { id: booking.id },
      data: {
        status: toStatus,
        statusHistory: {
          create: {
            fromStatus: booking.status,
            toStatus,
            changedByUserId: userId,
            reason: reason || 'Updated by staff',
          },
        },
      },
    });

    await this.auditService.log({
      userId,
      action: 'BOOKING_STATUS_CHANGED',
      resource: 'Booking',
      resourceId: booking.id,
      metadata: { from: booking.status, to: toStatus, reason },
    });

    return updated;
  }
}
