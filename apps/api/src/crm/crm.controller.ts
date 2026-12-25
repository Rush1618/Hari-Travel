import { Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { BookingStatus, RoleCode } from '@prisma/client';
import { QuoteLineItem } from '@hhh/pricing-engine';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CrmService } from './crm.service';

interface StaffRequest {
  user: { sub: string; email: string; roles: RoleCode[] };
}

@ApiTags('Employee CRM')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(
  RoleCode.SUPER_ADMIN,
  RoleCode.BUSINESS_MANAGER,
  RoleCode.TRAVEL_CONSULTANT,
  RoleCode.BOOKING_OPERATIONS,
)
@Controller('crm')
export class CrmController {
  constructor(private readonly crmService: CrmService) {}

  @Get('overview')
  getOverview(@Req() req: StaffRequest) {
    return this.crmService.getOverview(req.user.sub, req.user.roles);
  }

  @Get('leads')
  listLeads(@Req() req: StaffRequest, @Query('q') q?: string, @Query('status') status?: string) {
    return this.crmService.listLeads(req.user.sub, req.user.roles, q, status);
  }

  @Patch('leads/:id/status')
  updateLeadStatus(
    @Req() req: StaffRequest,
    @Param('id') id: string,
    @Body() body: { status: string },
  ) {
    return this.crmService.claimOrUpdateLeadStatus(req.user.sub, req.user.roles, id, body.status);
  }

  @Get('quotations')
  listQuotations(@Req() req: StaffRequest) {
    return this.crmService.listQuotations(req.user.sub, req.user.roles);
  }

  @Post('quotations')
  createQuotation(
    @Req() req: StaffRequest,
    @Body()
    body: {
      leadId: string;
      validUntil: string;
      items: QuoteLineItem[];
      discountPaise?: number;
      depositPercentageBps?: number;
    },
  ) {
    return this.crmService.createQuotation(req.user.sub, req.user.roles, body);
  }

  @Post('quotations/:id/send')
  sendQuotation(@Req() req: StaffRequest, @Param('id') id: string) {
    return this.crmService.sendQuotation(req.user.sub, req.user.roles, id);
  }

  @Get('bookings')
  listBookings(@Req() req: StaffRequest) {
    return this.crmService.listBookings(req.user.sub, req.user.roles);
  }

  @Post('bookings/:id/supplier-reservations')
  recordSupplierConfirmation(
    @Req() req: StaffRequest,
    @Param('id') id: string,
    @Body() body: { supplierName: string; confirmationRef: string },
  ) {
    return this.crmService.recordSupplierConfirmation(req.user.sub, id, body);
  }

  @Patch('bookings/:id/status')
  transitionBookingStatus(
    @Req() req: StaffRequest,
    @Param('id') id: string,
    @Body() body: { toStatus: BookingStatus; reason?: string },
  ) {
    return this.crmService.transitionBookingStatus(req.user.sub, req.user.roles, id, body.toStatus, body.reason);
  }
}
