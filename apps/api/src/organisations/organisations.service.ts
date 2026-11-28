import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import {
  CreateDepartmentInput,
  CreateDesignationInput,
  CreateBranchInput,
  CreateJobGradeInput,
} from '@nexora/validation';

@Injectable()
export class OrganisationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  // ==========================================
  // Unified Metadata for Dropdowns
  // ==========================================
  async getOrgMetadata(tenantId: string) {
    const [branches, departments, designations, jobGrades, costCentres] = await Promise.all([
      this.prisma.client.branch.findMany({ where: { tenantId }, orderBy: { name: 'asc' } }),
      this.prisma.client.department.findMany({ where: { tenantId }, orderBy: { name: 'asc' } }),
      this.prisma.client.designation.findMany({ where: { tenantId }, orderBy: { level: 'asc' } }),
      this.prisma.client.jobGrade.findMany({ where: { tenantId }, orderBy: { level: 'asc' } }),
      this.prisma.client.costCentre.findMany({ where: { tenantId }, orderBy: { name: 'asc' } }),
    ]);

    return {
      branches,
      departments,
      designations,
      jobGrades,
      costCentres,
    };
  }

  // ==========================================
  // Departments
  // ==========================================
  async getDepartments(tenantId: string) {
    return this.prisma.client.department.findMany({
      where: { tenantId },
      include: {
        parent: { select: { id: true, name: true, code: true } },
        _count: { select: { employees: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async createDepartment(tenantId: string, input: CreateDepartmentInput, userId?: string) {
    // Get primary organisation for tenant
    let org = await this.prisma.client.organisation.findFirst({ where: { tenantId } });
    if (!org) {
      org = await this.prisma.client.organisation.create({
        data: {
          tenantId,
          name: 'Main Organisation',
          code: 'MAIN',
        },
      });
    }

    const existing = await this.prisma.client.department.findFirst({
      where: { tenantId, code: input.code },
    });

    if (existing) {
      throw new ConflictException(`Department code "${input.code}" already exists`);
    }

    const dept = await this.prisma.client.department.create({
      data: {
        tenantId,
        organisationId: org.id,
        name: input.name,
        code: input.code,
        parentId: input.parentId || null,
      },
    });

    await this.audit.log({
      tenantId,
      userId,
      action: 'DEPARTMENT_CREATE',
      entity: 'Department',
      entityId: dept.id,
      details: { name: dept.name, code: dept.code },
    });

    return dept;
  }

  // ==========================================
  // Designations
  // ==========================================
  async getDesignations(tenantId: string) {
    return this.prisma.client.designation.findMany({
      where: { tenantId },
      include: {
        _count: { select: { employees: true } },
      },
      orderBy: { level: 'asc' },
    });
  }

  async createDesignation(tenantId: string, input: CreateDesignationInput, userId?: string) {
    const existing = await this.prisma.client.designation.findFirst({
      where: { tenantId, code: input.code },
    });

    if (existing) {
      throw new ConflictException(`Designation code "${input.code}" already exists`);
    }

    const designation = await this.prisma.client.designation.create({
      data: {
        tenantId,
        name: input.name,
        code: input.code,
        level: input.level || 1,
      },
    });

    await this.audit.log({
      tenantId,
      userId,
      action: 'DESIGNATION_CREATE',
      entity: 'Designation',
      entityId: designation.id,
      details: { name: designation.name, code: designation.code },
    });

    return designation;
  }

  // ==========================================
  // Branches
  // ==========================================
  async getBranches(tenantId: string) {
    return this.prisma.client.branch.findMany({
      where: { tenantId },
      include: {
        _count: { select: { employees: true } },
      },
      orderBy: { name: 'asc' },
    });
  }

  async createBranch(tenantId: string, input: CreateBranchInput, userId?: string) {
    let org = await this.prisma.client.organisation.findFirst({ where: { tenantId } });
    if (!org) {
      org = await this.prisma.client.organisation.create({
        data: {
          tenantId,
          name: 'Main Organisation',
          code: 'MAIN',
        },
      });
    }

    const branch = await this.prisma.client.branch.create({
      data: {
        tenantId,
        organisationId: org.id,
        name: input.name,
        code: input.code,
        city: input.city,
        state: input.state,
        country: input.country || 'India',
        postalCode: input.postalCode,
        isHeadquarters: input.isHeadquarters || false,
      },
    });

    await this.audit.log({
      tenantId,
      userId,
      action: 'BRANCH_CREATE',
      entity: 'Branch',
      entityId: branch.id,
      details: { name: branch.name, code: branch.code },
    });

    return branch;
  }

  // ==========================================
  // Job Grades
  // ==========================================
  async getJobGrades(tenantId: string) {
    return this.prisma.client.jobGrade.findMany({
      where: { tenantId },
      orderBy: { level: 'asc' },
    });
  }

  async createJobGrade(tenantId: string, input: CreateJobGradeInput, userId?: string) {
    const jobGrade = await this.prisma.client.jobGrade.create({
      data: {
        tenantId,
        name: input.name,
        code: input.code,
        level: input.level || 1,
        minSalary: input.minSalary,
        maxSalary: input.maxSalary,
      },
    });

    return jobGrade;
  }
}
