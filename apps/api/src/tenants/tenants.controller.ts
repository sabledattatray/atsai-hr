import { Controller, Get, Post, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TenantsService } from './tenants.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@ApiTags('Tenants')
@Controller('tenants')
export class TenantsController {
  constructor(private readonly tenantsService: TenantsService) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @ApiOperation({ summary: 'List all platform tenants (Super Admin only)' })
  async listAll() {
    return this.tenantsService.findAll();
  }

  @Get(':slug')
  @ApiOperation({ summary: 'Get public tenant metadata by slug' })
  async getBySlug(@Param('slug') slug: string) {
    return this.tenantsService.findBySlug(slug);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('SUPER_ADMIN')
  @ApiOperation({ summary: 'Provision a new tenant organization' })
  async createTenant(
    @Body() body: { name: string; slug: string; plan?: 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE' },
    @CurrentUser() user: any,
  ) {
    return this.tenantsService.createTenant(body, user.id);
  }
}
