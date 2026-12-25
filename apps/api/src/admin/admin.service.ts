import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PriceUnit, ProductStatus, RoleCode } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class AdminService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async getOverview() {
    const [
      totalLeads,
      totalCustomers,
      totalEmployees,
      totalDestinations,
      totalPackages,
      totalProperties,
      bookings,
      recentLogs,
    ] = await Promise.all([
      this.prisma.lead.count(),
      this.prisma.customerProfile.count(),
      this.prisma.employeeProfile.count(),
      this.prisma.destination.count(),
      this.prisma.package.count(),
      this.prisma.property.count(),
      this.prisma.booking.findMany({
        select: { status: true, totalAmountPaise: true, paidAmountPaise: true, balanceAmountPaise: true },
      }),
      this.prisma.auditLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: { user: { select: { email: true } } },
      }),
    ]);

    const grossBookingValuePaise = bookings.reduce((s, b) => s + b.totalAmountPaise, 0);
    const collectedPaymentsPaise = bookings.reduce((s, b) => s + b.paidAmountPaise, 0);
    const outstandingBalancesPaise = bookings.reduce((s, b) => s + Math.max(0, b.balanceAmountPaise), 0);

    return {
      counts: {
        totalLeads,
        totalCustomers,
        totalEmployees,
        totalDestinations,
        totalPackages,
        totalProperties,
        totalBookings: bookings.length,
        confirmedBookings: bookings.filter((b) => b.status === 'BOOKING_CONFIRMED').length,
      },
      financials: {
        grossBookingValuePaise,
        collectedPaymentsPaise,
        outstandingBalancesPaise,
      },
      recentLogs,
    };
  }

  listEmployees() {
    return this.prisma.employeeProfile.findMany({
      include: {
        user: {
          select: {
            email: true,
            isActive: true,
            userRoles: { include: { role: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createEmployee(
    actorUserId: string,
    input: { fullName: string; email: string; employeeCode: string; department?: string; roleCode: RoleCode; password: string },
  ) {
    const existing = await this.prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    if (existing) throw new ConflictException('Email is already registered.');

    const role = await this.prisma.role.findUniqueOrThrow({ where: { code: input.roleCode } });
    const passwordHash = await bcrypt.hash(input.password, 12);

    const user = await this.prisma.user.create({
      data: {
        email: input.email.toLowerCase(),
        passwordHash,
        employeeProfile: {
          create: {
            employeeCode: input.employeeCode,
            fullName: input.fullName,
            department: input.department,
          },
        },
        userRoles: { create: { roleId: role.id } },
      },
      include: { employeeProfile: true },
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'EMPLOYEE_CREATED',
      resource: 'User',
      resourceId: user.id,
      metadata: { roleCode: input.roleCode, employeeCode: input.employeeCode },
    });

    return user;
  }

  async getCatalog() {
    const [destinations, packages, properties, cruises] = await Promise.all([
      this.prisma.destination.findMany({ orderBy: { name: 'asc' } }),
      this.prisma.package.findMany({ include: { destination: true }, orderBy: { name: 'asc' } }),
      this.prisma.property.findMany({ include: { destination: true }, orderBy: { name: 'asc' } }),
      this.prisma.cruiseProduct.findMany({ orderBy: { name: 'asc' } }),
    ]);
    return { destinations, packages, properties, cruises };
  }

  async updatePackageStatus(actorUserId: string, packageId: string, status: ProductStatus) {
    const pkg = await this.prisma.package.findUnique({ where: { id: packageId } });
    if (!pkg) throw new NotFoundException('Package not found.');

    const updated = await this.prisma.package.update({
      where: { id: packageId },
      data: {
        status,
        ...(status === ProductStatus.PUBLISHED ? { ownerVerifiedAt: new Date() } : {}),
      },
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'PACKAGE_STATUS_UPDATED',
      resource: 'Package',
      resourceId: packageId,
      metadata: { status },
    });

    return updated;
  }

  async createPackage(
    actorUserId: string,
    input: {
      name: string;
      destinationId: string;
      category: string;
      shortDescription: string;
      nights?: number;
      days?: number;
      priceAmountPaise?: number;
      priceUnit?: PriceUnit;
    },
  ) {
    const slug = `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString(36)}`;
    const pkg = await this.prisma.package.create({
      data: {
        slug,
        name: input.name.trim(),
        destinationId: input.destinationId,
        category: input.category.trim(),
        shortDescription: input.shortDescription.trim(),
        nights: input.nights,
        days: input.days,
        priceAmountPaise: input.priceAmountPaise,
        priceUnit: input.priceUnit || PriceUnit.CUSTOM_QUOTE,
        status: ProductStatus.DRAFT,
      },
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'PACKAGE_CREATED',
      resource: 'Package',
      resourceId: pkg.id,
      metadata: { name: pkg.name },
    });

    return pkg;
  }

  async createProperty(
    actorUserId: string,
    input: {
      name: string;
      destinationId: string;
      propertyType: string;
      bedrooms?: number;
      maxGuests?: number;
      basePricePerNight?: number;
    },
  ) {
    const slug = `${input.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${Date.now().toString(36)}`;
    const prop = await this.prisma.property.create({
      data: {
        slug,
        name: input.name.trim(),
        destinationId: input.destinationId,
        propertyType: input.propertyType.trim(),
        bedrooms: input.bedrooms,
        maxGuests: input.maxGuests,
        basePricePerNight: input.basePricePerNight,
        status: ProductStatus.DRAFT,
      },
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'PROPERTY_CREATED',
      resource: 'Property',
      resourceId: prop.id,
      metadata: { name: prop.name },
    });

    return prop;
  }

  listAllBookings() {
    return this.prisma.booking.findMany({
      include: {
        customer: { select: { fullName: true } },
        assignedEmployee: { select: { fullName: true, employeeCode: true } },
        paymentOrders: true,
        supplierReservations: true,
      },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }

  listAuditLogs() {
    return this.prisma.auditLog.findMany({
      include: { user: { select: { email: true } } },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
  }
}
