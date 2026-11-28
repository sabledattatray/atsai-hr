import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import * as argon2 from 'argon2';
import { CreateEmployeeInput, UpdateEmployeeInput } from '@nexora/validation';
import { HRDashboardStats, EmployeeSummary } from '@nexora/types';

@Injectable()
export class EmployeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Create an employee with optional portal login account and timeline initiation
   */
  async createEmployee(tenantId: string, input: CreateEmployeeInput, actorUserId?: string) {
    // 1. Uniqueness check
    const existing = await this.prisma.client.employee.findFirst({
      where: {
        tenantId,
        OR: [
          { employeeNumber: input.employeeNumber },
          { workEmail: input.workEmail.toLowerCase() },
        ],
      },
    });

    if (existing) {
      if (existing.employeeNumber === input.employeeNumber) {
        throw new ConflictException(`Employee number "${input.employeeNumber}" already exists`);
      }
      throw new ConflictException(`Work email "${input.workEmail}" already exists`);
    }

    let linkedUserId: string | null = null;

    // 2. User account creation if requested
    if (input.createUserAccount) {
      const password = input.userPassword || 'Nexora@Employee123';
      const hashedPassword = await argon2.hash(password, { type: argon2.argon2id });

      let user = await this.prisma.client.user.findUnique({
        where: { email: input.workEmail.toLowerCase() },
      });

      if (!user) {
        user = await this.prisma.client.user.create({
          data: {
            email: input.workEmail.toLowerCase(),
            passwordHash: hashedPassword,
            firstName: input.firstName,
            lastName: input.lastName,
            emailVerified: true,
            status: 'ACTIVE',
          },
        });
      }

      linkedUserId = user.id;

      // Link membership
      await this.prisma.client.userTenantMembership.upsert({
        where: { userId_tenantId: { userId: user.id, tenantId } },
        update: {},
        create: {
          userId: user.id,
          tenantId,
          status: 'ACTIVE',
        },
      });

      // Assign EMPLOYEE role
      const employeeRole = await this.prisma.client.role.findFirst({
        where: { code: 'EMPLOYEE', tenantId: null },
      });

      if (employeeRole) {
        await this.prisma.client.userRoleMapping.upsert({
          where: {
            userId_tenantId_roleId: {
              userId: user.id,
              tenantId,
              roleId: employeeRole.id,
            },
          },
          update: {},
          create: {
            userId: user.id,
            tenantId,
            roleId: employeeRole.id,
          },
        });
      }
    }

    // 3. Create Employee Master Record
    const employee = await this.prisma.client.employee.create({
      data: {
        tenantId,
        userId: linkedUserId,
        employeeNumber: input.employeeNumber,
        firstName: input.firstName,
        lastName: input.lastName,
        displayName: input.displayName || `${input.firstName} ${input.lastName}`,
        workEmail: input.workEmail.toLowerCase(),
        personalEmail: input.personalEmail ? input.personalEmail.toLowerCase() : null,
        phone: input.phone || null,
        dateOfBirth: input.dateOfBirth ? new Date(input.dateOfBirth) : null,
        gender: input.gender || null,
        maritalStatus: input.maritalStatus || null,
        bloodGroup: input.bloodGroup || null,

        joiningDate: new Date(input.joiningDate),
        status: (input.status as any) || 'PROBATION',
        employmentType: (input.employmentType as any) || 'FULL_TIME',
        workModel: (input.workModel as any) || 'ON_SITE',
        probationDurationDays: input.probationDurationDays || 90,
        noticePeriodDays: input.noticePeriodDays || 30,

        departmentId: input.departmentId || null,
        designationId: input.designationId || null,
        branchId: input.branchId || null,
        jobGradeId: input.jobGradeId || null,
        costCentreId: input.costCentreId || null,
        reportingManagerId: input.reportingManagerId || null,

        emergencyContactName: input.emergencyContactName || null,
        emergencyContactPhone: input.emergencyContactPhone || null,
        emergencyContactRelation: input.emergencyContactRelation || null,

        // Statutory
        panNumber: input.panNumber ? input.panNumber.toUpperCase() : null,
        aadhaarNumber: input.aadhaarNumber || null,
        uanNumber: input.uanNumber || null,
        pfNumber: input.pfNumber || null,
        esiNumber: input.esiNumber || null,
        taxRegime: (input.taxRegime as any) || 'NEW',

        // Bank
        bankName: input.bankName || null,
        accountNumber: input.accountNumber || null,
        ifscCode: input.ifscCode ? input.ifscCode.toUpperCase() : null,
        accountHolderName: input.accountHolderName || null,
      },
      include: {
        department: true,
        designation: true,
        branch: true,
      },
    });

    // 4. Initial Timeline Event
    await this.prisma.client.employeeTimeline.create({
      data: {
        tenantId,
        employeeId: employee.id,
        eventType: 'JOINED',
        title: 'Joined Organization',
        newValue: employee.status,
        effectiveDate: employee.joiningDate,
        remarks: `Joined as ${employee.designation?.name || 'Employee'} in ${employee.department?.name || 'General'}`,
        createdById: actorUserId || null,
      },
    });

    // 5. Audit Log
    await this.audit.log({
      tenantId,
      userId: actorUserId,
      action: 'EMPLOYEE_CREATE',
      entity: 'Employee',
      entityId: employee.id,
      details: {
        employeeNumber: employee.employeeNumber,
        name: `${employee.firstName} ${employee.lastName}`,
        department: employee.department?.name,
      },
    });

    return employee;
  }

  /**
   * Search and list employees with pagination
   */
  async findAll(tenantId: string, params: {
    search?: string;
    departmentId?: string;
    branchId?: string;
    status?: string;
    page?: number;
    limit?: number;
  }) {
    const page = Number(params.page) || 1;
    const limit = Number(params.limit) || 20;
    const skip = (page - 1) * limit;

    const where: any = { tenantId };

    if (params.departmentId) where.departmentId = params.departmentId;
    if (params.branchId) where.branchId = params.branchId;
    if (params.status) where.status = params.status;

    if (params.search) {
      where.OR = [
        { firstName: { contains: params.search, mode: 'insensitive' } },
        { lastName: { contains: params.search, mode: 'insensitive' } },
        { employeeNumber: { contains: params.search, mode: 'insensitive' } },
        { workEmail: { contains: params.search, mode: 'insensitive' } },
      ];
    }

    const [total, items] = await Promise.all([
      this.prisma.client.employee.count({ where }),
      this.prisma.client.employee.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          department: { select: { id: true, name: true, code: true } },
          designation: { select: { id: true, name: true, code: true } },
          branch: { select: { id: true, name: true, city: true } },
          reportingManager: {
            select: { id: true, firstName: true, lastName: true, employeeNumber: true },
          },
        },
      }),
    ]);

    return {
      items,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Find employee by ID with full details, reportees, documents, timeline
   */
  async findById(tenantId: string, id: string) {
    const employee = await this.prisma.client.employee.findFirst({
      where: { id, tenantId },
      include: {
        department: true,
        designation: true,
        branch: true,
        jobGrade: true,
        costCentre: true,
        reportingManager: {
          select: { id: true, firstName: true, lastName: true, employeeNumber: true, workEmail: true },
        },
        directReports: {
          select: {
            id: true,
            employeeNumber: true,
            firstName: true,
            lastName: true,
            workEmail: true,
            status: true,
            designation: { select: { name: true } },
          },
        },
        documents: {
          orderBy: { uploadedAt: 'desc' },
        },
        timeline: {
          orderBy: { effectiveDate: 'desc' },
        },
      },
    });

    if (!employee) {
      throw new NotFoundException(`Employee with ID "${id}" not found`);
    }

    return employee;
  }

  /**
   * Find employee profile for the currently logged-in user
   */
  async findSelfProfile(tenantId: string, userId: string) {
    const employee = await this.prisma.client.employee.findFirst({
      where: { tenantId, userId },
      include: {
        department: true,
        designation: true,
        branch: true,
        reportingManager: {
          select: { id: true, firstName: true, lastName: true, employeeNumber: true, workEmail: true },
        },
        directReports: {
          select: {
            id: true,
            employeeNumber: true,
            firstName: true,
            lastName: true,
            workEmail: true,
            status: true,
            designation: { select: { name: true } },
          },
        },
        documents: true,
        timeline: true,
      },
    });

    return employee;
  }

  /**
   * Update employee record with effective-dated timeline tracking
   */
  async updateEmployee(
    tenantId: string,
    id: string,
    input: UpdateEmployeeInput,
    actorUserId?: string,
  ) {
    const current = await this.findById(tenantId, id);

    // Track status, department, designation, or manager changes
    const timelineEvents = [];

    if (input.status && input.status !== current.status) {
      timelineEvents.push({
        tenantId,
        employeeId: id,
        eventType: 'STATUS_CHANGED' as any,
        title: `Status changed to ${input.status}`,
        previousValue: current.status,
        newValue: input.status,
        remarks: 'Status updated by HR Administrator',
        createdById: actorUserId,
      });
    }

    if (input.departmentId && input.departmentId !== current.departmentId) {
      const newDept = await this.prisma.client.department.findUnique({
        where: { id: input.departmentId },
      });
      timelineEvents.push({
        tenantId,
        employeeId: id,
        eventType: 'DEPARTMENT_TRANSFERRED' as any,
        title: `Transferred to ${newDept?.name || 'Department'}`,
        previousValue: current.department?.name,
        newValue: newDept?.name,
        remarks: 'Department transfer recorded',
        createdById: actorUserId,
      });
    }

    if (input.designationId && input.designationId !== current.designationId) {
      const newDesig = await this.prisma.client.designation.findUnique({
        where: { id: input.designationId },
      });
      timelineEvents.push({
        tenantId,
        employeeId: id,
        eventType: 'DESIGNATION_CHANGED' as any,
        title: `Promoted / Re-designated to ${newDesig?.name || 'Role'}`,
        previousValue: current.designation?.name,
        newValue: newDesig?.name,
        remarks: 'Designation updated',
        createdById: actorUserId,
      });
    }

    if (input.reportingManagerId && input.reportingManagerId !== current.reportingManagerId) {
      timelineEvents.push({
        tenantId,
        employeeId: id,
        eventType: 'MANAGER_CHANGED' as any,
        title: 'Reporting Manager changed',
        previousValue: current.reportingManager?.firstName ? `${current.reportingManager.firstName} ${current.reportingManager.lastName}` : null,
        newValue: input.reportingManagerId,
        remarks: 'Manager reassignment',
        createdById: actorUserId,
      });
    }

    // Save timeline events
    if (timelineEvents.length > 0) {
      await this.prisma.client.employeeTimeline.createMany({
        data: timelineEvents,
      });
    }

    // Update employee fields
    const updated = await this.prisma.client.employee.update({
      where: { id },
      data: {
        firstName: input.firstName,
        lastName: input.lastName,
        displayName: input.displayName,
        phone: input.phone,
        personalEmail: input.personalEmail,
        status: input.status as any,
        employmentType: input.employmentType as any,
        workModel: input.workModel as any,
        departmentId: input.departmentId,
        designationId: input.designationId,
        branchId: input.branchId,
        reportingManagerId: input.reportingManagerId,
        panNumber: input.panNumber ? input.panNumber.toUpperCase() : undefined,
        uanNumber: input.uanNumber,
        pfNumber: input.pfNumber,
        esiNumber: input.esiNumber,
        taxRegime: input.taxRegime as any,
        bankName: input.bankName,
        accountNumber: input.accountNumber,
        ifscCode: input.ifscCode ? input.ifscCode.toUpperCase() : undefined,
      },
    });

    await this.audit.log({
      tenantId,
      userId: actorUserId,
      action: 'EMPLOYEE_UPDATE',
      entity: 'Employee',
      entityId: id,
      details: { changes: Object.keys(input) },
    });

    return updated;
  }

  /**
   * Organization Reporting Hierarchy Tree
   */
  async getHierarchy(tenantId: string) {
    const employees = await this.prisma.client.employee.findMany({
      where: { tenantId, status: { not: 'TERMINATED' } },
      select: {
        id: true,
        employeeNumber: true,
        firstName: true,
        lastName: true,
        avatarUrl: true,
        status: true,
        workEmail: true,
        reportingManagerId: true,
        designation: { select: { name: true } },
        department: { select: { name: true } },
      },
    });

    // Build hierarchy map
    const map = new Map<string, any>();
    const roots: any[] = [];

    employees.forEach((emp) => {
      map.set(emp.id, { ...emp, children: [] });
    });

    employees.forEach((emp) => {
      if (emp.reportingManagerId && map.has(emp.reportingManagerId)) {
        map.get(emp.reportingManagerId).children.push(map.get(emp.id));
      } else {
        roots.push(map.get(emp.id));
      }
    });

    return roots;
  }

  /**
   * HR Dashboard Statistics
   */
  async getDashboardStats(tenantId: string): Promise<HRDashboardStats> {
    const [totalEmployees, activeCount, probationCount, noticeCount, departments, recent] =
      await Promise.all([
        this.prisma.client.employee.count({ where: { tenantId } }),
        this.prisma.client.employee.count({ where: { tenantId, status: 'ACTIVE' } }),
        this.prisma.client.employee.count({ where: { tenantId, status: 'PROBATION' } }),
        this.prisma.client.employee.count({ where: { tenantId, status: 'NOTICE_PERIOD' } }),
        this.prisma.client.department.findMany({
          where: { tenantId },
          select: {
            name: true,
            _count: { select: { employees: true } },
          },
        }),
        this.prisma.client.employee.findMany({
          where: { tenantId },
          take: 5,
          orderBy: { joiningDate: 'desc' },
          include: {
            department: { select: { id: true, name: true, code: true } },
            designation: { select: { id: true, name: true, code: true } },
            branch: { select: { id: true, name: true, city: true } },
          },
        }),
      ]);

    const departmentBreakdown = departments.map((d) => ({
      departmentName: d.name,
      count: d._count.employees,
    }));

    return {
      totalEmployees,
      activeCount,
      probationCount,
      noticeCount,
      departmentBreakdown,
      recentJoiners: recent as any,
    };
  }

  /**
   * Record employee document
   */
  async addDocument(
    tenantId: string,
    employeeId: string,
    data: { title: string; documentType: string; fileUrl: string; fileSize?: number; mimeType?: string },
    actorUserId?: string,
  ) {
    const doc = await this.prisma.client.employeeDocument.create({
      data: {
        tenantId,
        employeeId,
        title: data.title,
        documentType: (data.documentType as any) || 'OTHER',
        fileUrl: data.fileUrl,
        fileSize: data.fileSize,
        mimeType: data.mimeType,
      },
    });

    await this.audit.log({
      tenantId,
      userId: actorUserId,
      action: 'DOCUMENT_UPLOAD',
      entity: 'EmployeeDocument',
      entityId: doc.id,
      details: { title: doc.title, documentType: doc.documentType },
    });

    return doc;
  }
}
