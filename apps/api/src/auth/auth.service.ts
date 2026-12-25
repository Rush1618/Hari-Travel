import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { RoleCode } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { RegisterCustomerInput, LoginInput } from '@hhh/validators';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly auditService: AuditService,
  ) {}

  async registerCustomer(input: RegisterCustomerInput, ipAddress?: string) {
    const existing = await this.prisma.user.findUnique({ where: { email: input.email.toLowerCase() } });
    if (existing) {
      throw new ConflictException('An account with this email already exists.');
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const customerRole = await this.prisma.role.findUnique({ where: { code: RoleCode.CUSTOMER } });

    const user = await this.prisma.$transaction(async (tx) => {
      const created = await tx.user.create({
        data: {
          email: input.email.toLowerCase(),
          phone: input.phone,
          passwordHash,
          customerProfile: {
            create: {
              fullName: input.fullName,
              dpdpConsentAt: new Date(),
            },
          },
          consentRecords: {
            create: {
              purpose: 'ACCOUNT_AND_TRAVEL_SERVICE',
              granted: true,
            },
          },
        },
        include: { customerProfile: true },
      });

      if (customerRole) {
        await tx.userRole.create({
          data: { userId: created.id, roleId: customerRole.id },
        });
      }
      return created;
    });

    await this.auditService.log({
      userId: user.id,
      action: 'CUSTOMER_REGISTERED',
      resource: 'User',
      resourceId: user.id,
      ipAddress,
    });

    const token = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      roles: [RoleCode.CUSTOMER],
    });

    return {
      accessToken: token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.customerProfile?.fullName,
        roles: [RoleCode.CUSTOMER],
      },
    };
  }

  async login(input: LoginInput, ipAddress?: string) {
    const user = await this.prisma.user.findUnique({
      where: { email: input.email.toLowerCase() },
      include: {
        userRoles: { include: { role: true } },
        customerProfile: true,
        employeeProfile: true,
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid email or password.');
    }

    const valid = await bcrypt.compare(input.password, user.passwordHash);
    if (!valid) {
      await this.auditService.log({
        userId: user.id,
        action: 'LOGIN_FAILED',
        resource: 'User',
        resourceId: user.id,
        ipAddress,
      });
      throw new UnauthorizedException('Invalid email or password.');
    }

    const roles = user.userRoles.map((ur) => ur.role.code);

    await this.auditService.log({
      userId: user.id,
      action: 'LOGIN_SUCCESS',
      resource: 'User',
      resourceId: user.id,
      ipAddress,
    });

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,
      email: user.email,
      roles,
    });

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.employeeProfile?.fullName || user.customerProfile?.fullName || user.email,
        roles,
      },
    };
  }
}
