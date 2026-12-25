import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CustomerService } from './customer.service';

interface AuthenticatedRequest {
  user: { sub: string; email: string; roles: RoleCode[] };
}

@ApiTags('Customer Portal')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleCode.CUSTOMER, RoleCode.SUPER_ADMIN)
@Controller('customer')
export class CustomerController {
  constructor(private readonly customerService: CustomerService) {}

  @Get('dashboard')
  getDashboard(@Req() req: AuthenticatedRequest) {
    return this.customerService.getDashboard(req.user.sub);
  }

  @Get('enquiries')
  listEnquiries(@Req() req: AuthenticatedRequest) {
    return this.customerService.listEnquiries(req.user.sub);
  }

  @Get('quotations')
  listQuotations(@Req() req: AuthenticatedRequest) {
    return this.customerService.listQuotations(req.user.sub);
  }

  @Post('quotations/:id/respond')
  respondToQuotation(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() body: { decision: 'ACCEPT' | 'REQUEST_MODIFICATION'; note?: string },
  ) {
    return this.customerService.respondToQuotation(req.user.sub, id, body.decision, body.note);
  }

  @Get('bookings')
  listBookings(@Req() req: AuthenticatedRequest) {
    return this.customerService.listBookings(req.user.sub);
  }

  @Get('bookings/:id')
  getBookingDetail(@Req() req: AuthenticatedRequest, @Param('id') id: string) {
    return this.customerService.getBookingDetail(req.user.sub, id);
  }

  @Post('bookings/:id/cancel-request')
  requestCancellation(
    @Req() req: AuthenticatedRequest,
    @Param('id') id: string,
    @Body() body: { reason: string },
  ) {
    return this.customerService.requestCancellation(req.user.sub, id, body.reason);
  }

  @Patch('profile')
  updateProfile(
    @Req() req: AuthenticatedRequest,
    @Body() body: { fullName?: string; preferredCity?: string; phone?: string },
  ) {
    return this.customerService.updateProfile(req.user.sub, body);
  }
}
