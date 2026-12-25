import { Injectable } from '@nestjs/common';
import { DestinationScope, ProductStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PublicService {
  constructor(private readonly prisma: PrismaService) {}

  listDestinations(scope?: 'DOMESTIC' | 'INTERNATIONAL') {
    return this.prisma.destination.findMany({
      where: {
        status: ProductStatus.PUBLISHED,
        ...(scope ? { scope: scope as DestinationScope } : {}),
      },
      orderBy: { name: 'asc' },
    });
  }

  getDestinationBySlug(slug: string) {
    return this.prisma.destination.findFirst({
      where: { slug, status: ProductStatus.PUBLISHED },
      include: {
        packages: { where: { status: ProductStatus.PUBLISHED } },
        properties: { where: { status: ProductStatus.PUBLISHED } },
      },
    });
  }

  listPackages(destinationSlug?: string) {
    return this.prisma.package.findMany({
      where: {
        status: ProductStatus.PUBLISHED,
        ...(destinationSlug ? { destination: { slug: destinationSlug } } : {}),
      },
      include: { destination: true },
      orderBy: { name: 'asc' },
    });
  }

  listVillas(destinationSlug?: string) {
    return this.prisma.property.findMany({
      where: {
        status: ProductStatus.PUBLISHED,
        ...(destinationSlug ? { destination: { slug: destinationSlug } } : {}),
      },
      include: { destination: true },
      orderBy: { name: 'asc' },
    });
  }

  listCruises() {
    return this.prisma.cruiseProduct.findMany({
      where: { status: { in: [ProductStatus.PUBLISHED, ProductStatus.UNVERIFIED] } },
      orderBy: { name: 'asc' },
    });
  }

  async search(query?: string) {
    const q = query?.trim();
    const [destinations, packages, villas] = await Promise.all([
      this.prisma.destination.findMany({
        where: {
          status: ProductStatus.PUBLISHED,
          ...(q ? { name: { contains: q, mode: 'insensitive' } } : {}),
        },
        take: 12,
      }),
      this.prisma.package.findMany({
        where: {
          status: ProductStatus.PUBLISHED,
          ...(q
            ? {
                OR: [
                  { name: { contains: q, mode: 'insensitive' } },
                  { destination: { name: { contains: q, mode: 'insensitive' } } },
                ],
              }
            : {}),
        },
        include: { destination: true },
        take: 12,
      }),
      this.prisma.property.findMany({
        where: {
          status: ProductStatus.PUBLISHED,
          ...(q
            ? {
                OR: [
                  { name: { contains: q, mode: 'insensitive' } },
                  { destination: { name: { contains: q, mode: 'insensitive' } } },
                ],
              }
            : {}),
        },
        include: { destination: true },
        take: 12,
      }),
    ]);

    return {
      availabilityMode: 'ENQUIRY_BASED',
      notice: 'Results represent enquiry-based recommendations; live availability and pricing are confirmed by our travel consultants.',
      destinations,
      packages,
      villas,
    };
  }
}
