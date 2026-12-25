import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { PriceUnit, ProductStatus, RoleCode } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { AdminService } from './admin.service';

interface AdminRequest {
  user: { sub: string; roles: RoleCode[] };
}

@ApiTags('Admin Console')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.AUDITOR)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('overview')
  getOverview() {
    return this.adminService.getOverview();
  }

  @Get('employees')
  listEmployees() {
    return this.adminService.listEmployees();
  }

  @Post('employees')
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER)
  createEmployee(
    @Req() req: AdminRequest,
    @Body()
    body: {
      fullName: string;
      email: string;
      employeeCode: string;
      department?: string;
      roleCode: RoleCode;
      password: string;
    },
  ) {
    return this.adminService.createEmployee(req.user.sub, body);
  }

  @Get('catalog')
  getCatalog() {
    return this.adminService.getCatalog();
  }

  @Patch('packages/:id/status')
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  updatePackageStatus(
    @Req() req: AdminRequest,
    @Param('id') id: string,
    @Body() body: { status: ProductStatus },
  ) {
    return this.adminService.updatePackageStatus(req.user.sub, id, body.status);
  }

  @Post('packages')
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  createPackage(
    @Req() req: AdminRequest,
    @Body()
    body: {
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
    return this.adminService.createPackage(req.user.sub, body);
  }

  @Post('properties')
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  createProperty(
    @Req() req: AdminRequest,
    @Body()
    body: {
      name: string;
      destinationId: string;
      propertyType: string;
      bedrooms?: number;
      maxGuests?: number;
      basePricePerNight?: number;
    },
  ) {
    return this.adminService.createProperty(req.user.sub, body);
  }

  @Get('bookings')
  listAllBookings() {
    return this.adminService.listAllBookings();
  }

  @Get('audit-logs')
  listAuditLogs() {
    return this.adminService.listAuditLogs();
  }
}
