import { Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { CreateEnquiryInput } from '@hhh/validators';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class EnquiriesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  async createLeadFromEnquiry(input: CreateEnquiryInput, ipAddress?: string) {
    const year = new Date().getFullYear();
    const suffix = randomBytes(3).toString('hex').toUpperCase();
    const referenceNo = `ENQ-${year}-${suffix}`;

    const lead = await this.prisma.lead.create({
      data: {
        referenceNo,
        contactName: input.name,
        contactEmail: input.email.toLowerCase(),
        contactPhone: input.whatsappNumber,
        destinationText: input.destination,
        departureCity: input.departureCity,
        checkInDate: input.checkInDate ? new Date(input.checkInDate) : undefined,
        checkOutDate: input.checkOutDate ? new Date(input.checkOutDate) : undefined,
        adults: input.adults,
        children: input.children,
        accommodationType: input.accommodationType,
        budgetRange: input.budgetRange,
        travelCategory: input.travelCategory,
        specialRequests: [input.specialRequirements, input.message].filter(Boolean).join('\n\n') || undefined,
        status: 'NEW_ENQUIRY',
      },
    });

    await this.auditService.log({
      action: 'ENQUIRY_CREATED',
      resource: 'Lead',
      resourceId: lead.id,
      ipAddress,
      metadata: { referenceNo, destination: input.destination },
    });

    return {
      referenceNo: lead.referenceNo,
      status: lead.status,
      message: 'Your travel enquiry has been received. A travel consultant will contact you shortly.',
    };
  }
}
