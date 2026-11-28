import { Controller, Get, Post, Body, UseGuards, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganisationsService } from './organisations.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { SessionUser } from '@nexora/types';
import {
  CreateDepartmentInput,
  CreateDesignationInput,
  CreateBranchInput,
  CreateJobGradeInput,
} from '@nexora/validation';

@ApiTags('Organisation Setup')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('organisations')
export class OrganisationsController {
  constructor(private readonly orgService: OrganisationsService) {}

  @Get('meta')
  @ApiOperation({ summary: 'Get unified organization metadata (branches, depts, designations, grades)' })
  async getMetadata(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.getOrgMetadata(user.tenantId);
  }

  @Get('departments')
  @ApiOperation({ summary: 'List tenant departments' })
  async getDepartments(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.getDepartments(user.tenantId);
  }

  @Post('departments')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Create a new department' })
  async createDepartment(@CurrentUser() user: SessionUser, @Body() body: CreateDepartmentInput) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.createDepartment(user.tenantId, body, user.id);
  }

  @Get('designations')
  @ApiOperation({ summary: 'List tenant designations' })
  async getDesignations(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.getDesignations(user.tenantId);
  }

  @Post('designations')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Create a new designation' })
  async createDesignation(@CurrentUser() user: SessionUser, @Body() body: CreateDesignationInput) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.createDesignation(user.tenantId, body, user.id);
  }

  @Get('branches')
  @ApiOperation({ summary: 'List tenant branches and office locations' })
  async getBranches(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.getBranches(user.tenantId);
  }

  @Post('branches')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Create a new office branch' })
  async createBranch(@CurrentUser() user: SessionUser, @Body() body: CreateBranchInput) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.createBranch(user.tenantId, body, user.id);
  }

  @Get('job-grades')
  @ApiOperation({ summary: 'List tenant job grades' })
  async getJobGrades(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.getJobGrades(user.tenantId);
  }

  @Post('job-grades')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Create a new job grade' })
  async createJobGrade(@CurrentUser() user: SessionUser, @Body() body: CreateJobGradeInput) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.orgService.createJobGrade(user.tenantId, body, user.id);
  }
}
