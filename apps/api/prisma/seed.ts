import { existsSync } from 'fs';
import { resolve } from 'path';
import * as bcrypt from 'bcryptjs';
import { PrismaClient, DestinationScope, ProductStatus, PriceUnit, RoleCode } from '@prisma/client';

for (const envPath of [resolve(process.cwd(), '.env'), resolve(process.cwd(), '../../.env')]) {
  if (existsSync(envPath)) {
    process.loadEnvFile(envPath);
    break;
  }
}

const prisma = new PrismaClient();

async function main() {
  // 1. Seed RBAC Roles
  const roles: Array<{ code: RoleCode; name: string; description: string }> = [
    { code: RoleCode.SUPER_ADMIN, name: 'Super Admin', description: 'Full platform control' },
    { code: RoleCode.BUSINESS_MANAGER, name: 'Business Manager', description: 'Operations and analytics oversight' },
    { code: RoleCode.TRAVEL_CONSULTANT, name: 'Travel Consultant', description: 'Assigned leads, quotes, and customer follow-ups' },
    { code: RoleCode.BOOKING_OPERATIONS, name: 'Booking Operations', description: 'Supplier confirmations and vouchers' },
    { code: RoleCode.FINANCE_EXECUTIVE, name: 'Finance Executive', description: 'Payments, invoices, and refund approvals' },
    { code: RoleCode.CUSTOMER_SUPPORT, name: 'Customer Support', description: 'Support tickets and request intake' },
    { code: RoleCode.CONTENT_MANAGER, name: 'Content Manager', description: 'CMS, destinations, packages, and media' },
    { code: RoleCode.AUDITOR, name: 'Auditor', description: 'Read-only audit and financial logs' },
    { code: RoleCode.CUSTOMER, name: 'Customer', description: 'My Trips customer portal' },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where: { code: role.code },
      update: { name: role.name, description: role.description },
      create: role,
    });
  }

  // 2. Seed Domestic & International Destinations (preserved from existing business offerings)
  const domestic = [
    { slug: 'goa', name: 'Goa', state: 'Goa', shortIntro: 'Sun-drenched beaches, heritage quarters, and relaxed coastal stays.' },
    { slug: 'maharashtra', name: 'Maharashtra', state: 'Maharashtra', shortIntro: 'Hill stations, coastal retreats, and private luxury villas near Mumbai & Pune.' },
    { slug: 'kashmir', name: 'Kashmir', state: 'Jammu & Kashmir', shortIntro: 'Alpine valleys, shikara lakes, and scenic Himalayan itineraries.' },
    { slug: 'kerala', name: 'Kerala', state: 'Kerala', shortIntro: 'Serene backwaters, tea plantations, and coastal wellness getaways.' },
    { slug: 'ladakh', name: 'Ladakh', state: 'Ladakh', shortIntro: 'High-altitude passes, monasteries, and dramatic mountain landscapes.' },
    { slug: 'sikkim', name: 'Sikkim', state: 'Sikkim', shortIntro: 'Himalayan vistas, Gangtok culture, and Darjeeling tea gardens.' },
    { slug: 'himachal-pradesh', name: 'Himachal Pradesh', state: 'Himachal Pradesh', shortIntro: 'Mountain towns, pine valleys, and family adventure retreats.' },
    { slug: 'andaman-and-nicobar', name: 'Andaman and Nicobar', state: 'Andaman & Nicobar Islands', shortIntro: 'Turquoise lagoons, coral reefs, and island escapes.' },
    { slug: 'rajasthan', name: 'Rajasthan', state: 'Rajasthan', shortIntro: 'Royal forts, desert camps, and heritage palace experiences.' },
  ];

  const international = [
    { slug: 'dubai', name: 'Dubai', country: 'United Arab Emirates', shortIntro: 'Modern skylines, desert safaris, and family entertainment.' },
    { slug: 'maldives', name: 'Maldives', country: 'Maldives', shortIntro: 'Overwater villas, turquoise atolls, and romantic island escapes.' },
    { slug: 'sri-lanka', name: 'Sri Lanka', country: 'Sri Lanka', shortIntro: 'Cultural triangles, lush tea hills, and golden coastlines.' },
    { slug: 'seychelles', name: 'Seychelles', country: 'Seychelles', shortIntro: 'Granite-boulder beaches and secluded island sanctuaries.' },
    { slug: 'russia', name: 'Russia', country: 'Russia', shortIntro: 'Historic architecture, cultural landmarks, and curated city tours.' },
    { slug: 'thailand', name: 'Thailand', country: 'Thailand', shortIntro: 'Vibrant cities, island hopping, and tropical resorts.' },
    { slug: 'singapore', name: 'Singapore', country: 'Singapore', shortIntro: 'World-class attractions, gardens, and family city breaks.' },
  ];

  for (const d of domestic) {
    await prisma.destination.upsert({
      where: { slug: d.slug },
      update: {},
      create: {
        slug: d.slug,
        name: d.name,
        scope: DestinationScope.DOMESTIC,
        country: 'India',
        state: d.state,
        shortIntro: d.shortIntro,
        status: ProductStatus.PUBLISHED,
      },
    });
  }

  for (const d of international) {
    await prisma.destination.upsert({
      where: { slug: d.slug },
      update: {},
      create: {
        slug: d.slug,
        name: d.name,
        scope: DestinationScope.INTERNATIONAL,
        country: d.country,
        shortIntro: d.shortIntro,
        status: ProductStatus.PUBLISHED,
      },
    });
  }

  // 3. Seed 5 Initial Advertised Packages in DRAFT / UNVERIFIED state (no fabricated prices)
  const goa = await prisma.destination.findUniqueOrThrow({ where: { slug: 'goa' } });
  const sikkim = await prisma.destination.findUniqueOrThrow({ where: { slug: 'sikkim' } });
  const maharashtra = await prisma.destination.findUniqueOrThrow({ where: { slug: 'maharashtra' } });
  const kerala = await prisma.destination.findUniqueOrThrow({ where: { slug: 'kerala' } });
  const himachal = await prisma.destination.findUniqueOrThrow({ where: { slug: 'himachal-pradesh' } });

  const initialPackages = [
    {
      slug: 'goa-staycation-offer',
      name: 'Goa Staycation Offer',
      destinationId: goa.id,
      category: 'Staycation',
      shortDescription: 'Relaxed Goa staycation enquiry package. Pricing, dates, and inclusions await owner confirmation.',
    },
    {
      slug: 'sikkim-gangtok-darjeeling-tour',
      name: 'Sikkim — Gangtok and Darjeeling Tour',
      destinationId: sikkim.id,
      category: 'Family & Scenic',
      shortDescription: 'Curated Gangtok and Darjeeling hill-station tour. Pricing and itinerary await owner confirmation.',
    },
    {
      slug: 'magnificent-kerala',
      name: 'Magnificent Kerala',
      destinationId: kerala.id,
      category: 'Family & Honeymoon',
      shortDescription: 'Backwaters, hills, and coastal Kerala holiday. Pricing and inclusions await owner confirmation.',
    },
    {
      slug: 'golden-temple-and-vaishno-devi-trip',
      name: 'Golden Temple and Vaishno Devi Trip',
      destinationId: himachal.id,
      category: 'Religious & Family',
      shortDescription: 'Spiritual journey covering Amritsar and Vaishno Devi. Pricing and dates await owner confirmation.',
    },
  ];

  for (const pkg of initialPackages) {
    await prisma.package.upsert({
      where: { slug: pkg.slug },
      update: {},
      create: {
        ...pkg,
        priceUnit: PriceUnit.CUSTOM_QUOTE,
        status: ProductStatus.DRAFT,
      },
    });
  }

  await prisma.property.upsert({
    where: { slug: 'panchgani-luxury-3-bhk-villa' },
    update: {},
    create: {
      slug: 'panchgani-luxury-3-bhk-villa',
      name: 'Panchgani Luxury 3 BHK Villa',
      destinationId: maharashtra.id,
      propertyType: 'Luxury Villa',
      bedrooms: 3,
      status: ProductStatus.DRAFT,
    },
  });

  await prisma.cruiseProduct.upsert({
    where: { slug: 'cordelia-cruises' },
    update: {},
    create: {
      slug: 'cordelia-cruises',
      name: 'Cordelia Cruises',
      operatorName: 'Cordelia Cruises',
      status: ProductStatus.UNVERIFIED,
    },
  });

  // 4. Dev-only staff/admin test accounts (skipped in production)
  if (process.env.NODE_ENV !== 'production') {
    const devPassword = process.env.DEV_SEED_PASSWORD || 'DevPass@2026';
    const passwordHash = await bcrypt.hash(devPassword, 10);

    const adminRole = await prisma.role.findUniqueOrThrow({ where: { code: RoleCode.SUPER_ADMIN } });
    const agentRole = await prisma.role.findUniqueOrThrow({ where: { code: RoleCode.TRAVEL_CONSULTANT } });

    const adminUser = await prisma.user.upsert({
      where: { email: 'admin@hariholidayhome.local' },
      update: {},
      create: {
        email: 'admin@hariholidayhome.local',
        passwordHash,
        employeeProfile: {
          create: {
            employeeCode: 'EMP-001',
            fullName: 'Dev Super Admin',
            department: 'Administration',
          },
        },
        userRoles: { create: { roleId: adminRole.id } },
      },
    });

    const agentUser = await prisma.user.upsert({
      where: { email: 'agent@hariholidayhome.local' },
      update: {},
      create: {
        email: 'agent@hariholidayhome.local',
        passwordHash,
        employeeProfile: {
          create: {
            employeeCode: 'EMP-002',
            fullName: 'Dev Travel Consultant',
            department: 'Sales & Holidays',
          },
        },
        userRoles: { create: { roleId: agentRole.id } },
      },
    });

    console.log(`Dev accounts ready: ${adminUser.email}, ${agentUser.email}`);
  }

  console.log('Seed completed: RBAC roles, 16 destinations, 5 draft packages/villas, and Cordelia Cruises.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
