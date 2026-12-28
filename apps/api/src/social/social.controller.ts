import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { RoleCode } from '@prisma/client';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { SocialService } from './social.service';

interface AdminRequest {
  user: { sub: string; roles: RoleCode[] };
}

@ApiTags('Social Sync')
@Controller()
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Get('public/social-posts')
  listPublicPosts() {
    return this.socialService.listPublicPosts();
  }

  @Get('admin/social/posts')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  async listAdminPosts() {
    const [config, posts] = await Promise.all([
      Promise.resolve(this.socialService.getConfigStatus()),
      this.socialService.listAdminPosts(),
    ]);
    return { config, posts };
  }

  @Post('admin/social/facebook/sync')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  syncFromFacebook(@Req() req: AdminRequest) {
    return this.socialService.syncFromFacebook(req.user.sub);
  }

  @Post('admin/social/posts')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  createManualPost(
    @Req() req: AdminRequest,
    @Body() body: { message: string; mediaUrl?: string; permalinkUrl?: string; publishedAt?: string },
  ) {
    return this.socialService.createManualPost(req.user.sub, body);
  }

  @Patch('admin/social/posts/:id/visibility')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleCode.SUPER_ADMIN, RoleCode.BUSINESS_MANAGER, RoleCode.CONTENT_MANAGER)
  toggleVisibility(
    @Req() req: AdminRequest,
    @Param('id') id: string,
    @Body() body: { isPublishedOnSite: boolean },
  ) {
    return this.socialService.toggleVisibility(req.user.sub, id, body.isPublishedOnSite);
  }
}
