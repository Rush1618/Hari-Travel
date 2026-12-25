import { Body, Controller, Headers, Param, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { PaymentsService } from './payments.service';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('orders')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  createOrder(
    @Req() req: { user: { sub: string } },
    @Body() body: { bookingId: string; amountPaise: number; idempotencyKey?: string },
  ) {
    return this.paymentsService.createOrder(req.user.sub, body.bookingId, body.amountPaise, body.idempotencyKey);
  }

  @Post('manual')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard)
  submitManualPayment(
    @Req() req: { user: { sub: string } },
    @Body() body: { bookingId: string; amountPaise: number; method: string; referenceNo: string },
  ) {
    return this.paymentsService.submitManualPayment(
      req.user.sub,
      body.bookingId,
      body.amountPaise,
      body.method,
      body.referenceNo,
    );
  }

  @Post('manual/:orderId/verify')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.FINANCE_EXECUTIVE)
  verifyManualPayment(
    @Req() req: { user: { sub: string } },
    @Param('orderId') orderId: string,
    @Body() body: { approve: boolean },
  ) {
    return this.paymentsService.verifyManualPayment(req.user.sub, orderId, body.approve);
  }

  @Post('webhooks/sandbox')
  handleWebhook(
    @Headers('x-webhook-signature') signature: string | undefined,
    @Body() body: { gatewayOrderId: string; status: 'CAPTURED' | 'FAILED' },
  ) {
    return this.paymentsService.verifyWebhook(JSON.stringify(body), signature, body.gatewayOrderId, body.status);
  }
}
