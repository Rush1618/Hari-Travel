import { BadRequestException, Body, Controller, Post, Req } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Request } from 'express';
import { createEnquirySchema } from '@hhh/validators';
import { EnquiriesService } from './enquiries.service';

@ApiTags('Enquiries')
@Controller('enquiries')
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  async create(@Body() body: unknown, @Req() req: Request) {
    const parsed = createEnquirySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException(parsed.error.flatten());
    }
    return this.enquiriesService.createLeadFromEnquiry(parsed.data, req.ip);
  }
}
