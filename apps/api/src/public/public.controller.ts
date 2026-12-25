import { Controller, Get, NotFoundException, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { PublicService } from './public.service';

@ApiTags('Public Catalogue')
@Controller('public')
export class PublicController {
  constructor(private readonly publicService: PublicService) {}

  @Get('destinations')
  listDestinations(@Query('scope') scope?: 'DOMESTIC' | 'INTERNATIONAL') {
    return this.publicService.listDestinations(scope);
  }

  @Get('destinations/:slug')
  async getDestination(@Param('slug') slug: string) {
    const dest = await this.publicService.getDestinationBySlug(slug);
    if (!dest) {
      throw new NotFoundException(`Destination "${slug}" not found.`);
    }
    return dest;
  }

  @Get('packages')
  listPackages(@Query('destination') destinationSlug?: string) {
    return this.publicService.listPackages(destinationSlug);
  }

  @Get('villas')
  listVillas(@Query('destination') destinationSlug?: string) {
    return this.publicService.listVillas(destinationSlug);
  }

  @Get('cruises')
  listCruises() {
    return this.publicService.listCruises();
  }

  @Get('search')
  search(@Query('q') query?: string) {
    return this.publicService.search(query);
  }
}
