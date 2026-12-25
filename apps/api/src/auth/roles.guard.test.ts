import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';
import { ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RoleCode } from '@prisma/client';
import { RolesGuard } from './roles.guard';

describe('RolesGuard RBAC Enforcement', () => {
  it('allows access when user holds a required role', () => {
    const reflector = {
      getAllAndOverride: () => [RoleCode.SUPER_ADMIN, RoleCode.TRAVEL_CONSULTANT],
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    const ctx = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user: { roles: [RoleCode.TRAVEL_CONSULTANT] } }),
      }),
    } as any;

    assert.equal(guard.canActivate(ctx), true);
  });

  it('denies customer access to staff/admin routes with ForbiddenException', () => {
    const reflector = {
      getAllAndOverride: () => [RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER],
    } as unknown as Reflector;
    const guard = new RolesGuard(reflector);
    const ctx = {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({
        getRequest: () => ({ user: { roles: [RoleCode.CUSTOMER] } }),
      }),
    } as any;

    assert.throws(() => guard.canActivate(ctx), ForbiddenException);
  });
});
