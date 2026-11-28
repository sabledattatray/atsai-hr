import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { EmployeesService } from './employees.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { SessionUser } from '@nexora/types';
import { CreateEmployeeInput, UpdateEmployeeInput } from '@nexora/validation';

@ApiTags('Core HR & Employees')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get('stats')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN', 'HR_EXECUTIVE')
  @ApiOperation({ summary: 'Get HR dashboard statistics (Headcount, probation, department breakdown)' })
  async getDashboardStats(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.getDashboardStats(user.tenantId);
  }

  @Get('hierarchy')
  @ApiOperation({ summary: 'Get organization reporting hierarchy tree' })
  async getHierarchy(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.getHierarchy(user.tenantId);
  }

  @Get('me')
  @ApiOperation({ summary: 'Get current logged-in employee self profile' })
  async getSelfProfile(@CurrentUser() user: SessionUser) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.findSelfProfile(user.tenantId, user.id);
  }

  @Get()
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN', 'HR_EXECUTIVE', 'REPORTING_MANAGER')
  @ApiOperation({ summary: 'List employees with search and pagination' })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'departmentId', required: false })
  @ApiQuery({ name: 'branchId', required: false })
  @ApiQuery({ name: 'status', required: false })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  async findAll(
    @CurrentUser() user: SessionUser,
    @Query('search') search?: string,
    @Query('departmentId') departmentId?: string,
    @Query('branchId') branchId?: string,
    @Query('status') status?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.findAll(user.tenantId, {
      search,
      departmentId,
      branchId,
      status,
      page,
      limit,
    });
  }

  @Post()
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Create a new employee record' })
  async createEmployee(@CurrentUser() user: SessionUser, @Body() body: CreateEmployeeInput) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.createEmployee(user.tenantId, body, user.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get full employee profile by ID' })
  async findById(@CurrentUser() user: SessionUser, @Param('id') id: string) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.findById(user.tenantId, id);
  }

  @Put(':id')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Update employee record with timeline preservation' })
  async updateEmployee(
    @CurrentUser() user: SessionUser,
    @Param('id') id: string,
    @Body() body: UpdateEmployeeInput,
  ) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.updateEmployee(user.tenantId, id, body, user.id);
  }

  @Post(':id/documents')
  @Roles('SUPER_ADMIN', 'COMPANY_ADMIN', 'HR_ADMIN')
  @ApiOperation({ summary: 'Record employee document' })
  async addDocument(
    @CurrentUser() user: SessionUser,
    @Param('id') id: string,
    @Body() body: { title: string; documentType: string; fileUrl: string; fileSize?: number; mimeType?: string },
  ) {
    if (!user.tenantId) throw new BadRequestException('Tenant context required');
    return this.employeesService.addDocument(user.tenantId, id, body, user.id);
  }
}
