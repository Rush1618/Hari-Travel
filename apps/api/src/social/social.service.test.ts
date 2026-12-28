import { describe, it } from 'node:test';
import * as assert from 'node:assert/strict';
import { BadRequestException } from '@nestjs/common';
import { SocialService } from './social.service';

describe('SocialService Facebook Sync', () => {
  it('throws BadRequestException when Facebook Page credentials are missing', async () => {
    delete process.env.FACEBOOK_PAGE_ID;
    delete process.env.FACEBOOK_PAGE_ACCESS_TOKEN;

    const service = new SocialService({} as any, {} as any);
    await assert.rejects(() => service.syncFromFacebook('admin-1'), BadRequestException);
  });

  it('upserts posts returned by Meta Graph API and logs audit event', async () => {
    process.env.FACEBOOK_PAGE_ID = '123456789';
    process.env.FACEBOOK_PAGE_ACCESS_TOKEN = 'test-token';

    const upserted: string[] = [];
    let auditLogged = false;

    const fakePrisma = {
      socialPost: {
        upsert: async (args: { where: { externalPostId: string } }) => {
          upserted.push(args.where.externalPostId);
          return args;
        },
      },
    } as any;

    const fakeAudit = {
      log: async () => {
        auditLogged = true;
      },
    } as any;

    const fakeFetch = (async () => ({
      ok: true,
      json: async () => ({
        data: [
          {
            id: '123456789_101',
            message: 'New Goa Villa dates open for winter!',
            created_time: '2026-12-28T10:00:00+0000',
            permalink_url: 'https://facebook.com/123456789_101',
          },
          {
            id: '123456789_102',
            created_time: '2026-12-28T09:00:00+0000',
          },
        ],
      }),
    })) as unknown as typeof fetch;

    const service = new SocialService(fakePrisma, fakeAudit);
    const res = await service.syncFromFacebook('admin-1', fakeFetch);

    assert.equal(res.syncedCount, 1);
    assert.deepEqual(upserted, ['123456789_101']);
    assert.equal(auditLogged, true);

    delete process.env.FACEBOOK_PAGE_ID;
    delete process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  });
});
