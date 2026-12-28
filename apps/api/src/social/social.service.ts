import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';

interface GraphApiPost {
  id: string;
  message?: string;
  created_time: string;
  permalink_url?: string;
  full_picture?: string;
}

@Injectable()
export class SocialService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditService: AuditService,
  ) {}

  getConfigStatus() {
    const pageId = process.env.FACEBOOK_PAGE_ID?.trim() || '';
    const hasToken = Boolean(process.env.FACEBOOK_PAGE_ACCESS_TOKEN?.trim());
    return {
      configured: Boolean(pageId && hasToken),
      graphVersion: process.env.FACEBOOK_GRAPH_VERSION || 'v21.0',
      pageIdMasked: pageId ? `${pageId.slice(0, 4)}...${pageId.slice(-3)}` : null,
    };
  }

  listPublicPosts() {
    return this.prisma.socialPost.findMany({
      where: { isPublishedOnSite: true },
      orderBy: { publishedAt: 'desc' },
      take: 12,
    });
  }

  listAdminPosts() {
    return this.prisma.socialPost.findMany({
      orderBy: { publishedAt: 'desc' },
      take: 100,
    });
  }

  async syncFromFacebook(actorUserId: string, fetchImpl: typeof fetch = fetch) {
    const pageId = process.env.FACEBOOK_PAGE_ID?.trim();
    const token = process.env.FACEBOOK_PAGE_ACCESS_TOKEN?.trim();
    const version = process.env.FACEBOOK_GRAPH_VERSION || 'v21.0';

    if (!pageId || !token) {
      throw new BadRequestException(
        'Facebook Page sync is not configured. Set FACEBOOK_PAGE_ID and FACEBOOK_PAGE_ACCESS_TOKEN in .env.',
      );
    }

    const url = new URL(`https://graph.facebook.com/${version}/${encodeURIComponent(pageId)}/posts`);
    url.searchParams.set('fields', 'id,message,created_time,permalink_url,full_picture');
    url.searchParams.set('limit', '25');
    url.searchParams.set('access_token', token);

    const response = await fetchImpl(url.toString());
    const payload = (await response.json()) as { data?: GraphApiPost[]; error?: { message?: string } };

    if (!response.ok || payload.error) {
      throw new BadRequestException(payload.error?.message || 'Facebook Graph API request failed.');
    }

    const posts = (payload.data || []).filter((p) => Boolean(p.message?.trim()));
    let syncedCount = 0;

    for (const post of posts) {
      await this.prisma.socialPost.upsert({
        where: { externalPostId: post.id },
        update: {
          message: post.message!.trim(),
          mediaUrl: post.full_picture || null,
          permalinkUrl: post.permalink_url || null,
          publishedAt: new Date(post.created_time),
          syncedAt: new Date(),
        },
        create: {
          platform: 'FACEBOOK',
          externalPostId: post.id,
          message: post.message!.trim(),
          mediaUrl: post.full_picture || null,
          permalinkUrl: post.permalink_url || null,
          publishedAt: new Date(post.created_time),
          isPublishedOnSite: true,
        },
      });
      syncedCount += 1;
    }

    await this.auditService.log({
      userId: actorUserId,
      action: 'FACEBOOK_POSTS_SYNCED',
      resource: 'SocialPost',
      metadata: { syncedCount },
    });

    return { syncedCount };
  }

  async createManualPost(
    actorUserId: string,
    input: { message: string; mediaUrl?: string; permalinkUrl?: string; publishedAt?: string },
  ) {
    if (!input.message?.trim()) {
      throw new BadRequestException('Post message is required.');
    }

    const externalPostId = `MANUAL-FB-${Date.now()}-${randomBytes(3).toString('hex').toUpperCase()}`;
    const created = await this.prisma.socialPost.create({
      data: {
        platform: 'FACEBOOK',
        externalPostId,
        message: input.message.trim(),
        mediaUrl: input.mediaUrl?.trim() || null,
        permalinkUrl: input.permalinkUrl?.trim() || null,
        publishedAt: input.publishedAt ? new Date(input.publishedAt) : new Date(),
        isPublishedOnSite: true,
      },
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'SOCIAL_POST_MANUALLY_ADDED',
      resource: 'SocialPost',
      resourceId: created.id,
    });

    return created;
  }

  async toggleVisibility(actorUserId: string, id: string, isPublishedOnSite: boolean) {
    const existing = await this.prisma.socialPost.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Social post not found.');

    const updated = await this.prisma.socialPost.update({
      where: { id },
      data: { isPublishedOnSite },
    });

    await this.auditService.log({
      userId: actorUserId,
      action: 'SOCIAL_POST_VISIBILITY_UPDATED',
      resource: 'SocialPost',
      resourceId: id,
      metadata: { isPublishedOnSite },
    });

    return updated;
  }
}
