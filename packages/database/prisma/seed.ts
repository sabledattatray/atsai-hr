import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

const SYSTEM_PERMISSIONS = [
  // Tenant & Org
  { code: 'TENANT_MANAGE', module: 'TENANT', action: 'MANAGE', description: 'Manage SaaS tenants' },
  { code: 'ORG_VIEW', module: 'ORGANISATION', action: 'VIEW', description: 'View organisation structure' },
  { code: 'ORG_MANAGE', module: 'ORGANISATION', action: 'MANAGE', description: 'Manage organisation structure' },
  // User & RBAC
  { code: 'USER_VIEW', module: 'USER', action: 'VIEW', description: 'View user profiles' },
  { code: 'USER_MANAGE', module: 'USER', action: 'MANAGE', description: 'Create and edit users' },
  { code: 'ROLE_MANAGE', module: 'RBAC', action: 'MANAGE', description: 'Assign and edit roles and permissions' },
  // Employee
  { code: 'EMPLOYEE_VIEW', module: 'EMPLOYEE', action: 'VIEW', description: 'View employee directory and profiles' },
  { code: 'EMPLOYEE_MANAGE', module: 'EMPLOYEE', action: 'MANAGE', description: 'Manage employee master records' },
  // Recruitment
  { code: 'RECRUITMENT_VIEW', module: 'RECRUITMENT', action: 'VIEW', description: 'View jobs and candidates' },
  { code: 'RECRUITMENT_MANAGE', module: 'RECRUITMENT', action: 'MANAGE', description: 'Manage ATS and job requisitions' },
  // Attendance & Leave
  { code: 'ATTENDANCE_VIEW', module: 'ATTENDANCE', action: 'VIEW', description: 'View attendance records' },
  { code: 'ATTENDANCE_MANAGE', module: 'ATTENDANCE', action: 'MANAGE', description: 'Clock in/out and manage shifts' },
  { code: 'LEAVE_VIEW', module: 'LEAVE', action: 'VIEW', description: 'View leave balances' },
  { code: 'LEAVE_APPLY', module: 'LEAVE', action: 'APPLY', description: 'Apply for leaves' },
  { code: 'LEAVE_APPROVE', module: 'LEAVE', action: 'APPROVE', description: 'Approve or reject leaves' },
  // Payroll
  { code: 'PAYROLL_VIEW', module: 'PAYROLL', action: 'VIEW', description: 'View own payslips' },
  { code: 'PAYROLL_MANAGE', module: 'PAYROLL', action: 'MANAGE', description: 'Run payroll and process statutory filings' },
  // Audit
  { code: 'AUDIT_VIEW', module: 'AUDIT', action: 'VIEW', description: 'View audit logs' },
];

const SYSTEM_ROLES = [
  {
    code: 'SUPER_ADMIN',
    name: 'Super Administrator',
    description: 'Full global system control across all platform tenants',
    isSystem: true,
  },
  {
    code: 'COMPANY_ADMIN',
    name: 'Company Administrator',
    description: 'Full administrative access within the tenant organization',
    isSystem: true,
  },
  {
    code: 'HR_ADMIN',
    name: 'HR Administrator',
    description: 'Manages employee lifecycle, onboarding, and policies',
    isSystem: true,
  },
  {
    code: 'HR_EXECUTIVE',
    name: 'HR Executive',
    description: 'Operational day-to-day HR records and queries',
    isSystem: true,
  },
  {
    code: 'RECRUITER',
    name: 'Recruiter',
    description: 'Manages candidate sourcing, interviews, and offers',
    isSystem: true,
  },
  {
    code: 'REPORTING_MANAGER',
    name: 'Reporting Manager',
    description: 'Approves team attendance, leaves, and reviews performance',
    isSystem: true,
  },
  {
    code: 'EMPLOYEE',
    name: 'Employee',
    description: 'Standard self-service employee portal access',
    isSystem: true,
  },
  {
    code: 'FINANCE_ADMIN',
    name: 'Finance Administrator',
    description: 'Access to payroll, claims, and expense reporting',
    isSystem: true,
  },
];

async function main() {
  console.log('Seeding NEXORA HR foundation data...');

  // 1. Seed Permissions
  for (const perm of SYSTEM_PERMISSIONS) {
    await prisma.permission.upsert({
      where: { code: perm.code },
      update: { description: perm.description, module: perm.module, action: perm.action },
      create: perm,
    });
  }
  console.log(`✓ Seeded ${SYSTEM_PERMISSIONS.length} system permissions.`);

  // 2. Seed Global System Roles
  for (const role of SYSTEM_ROLES) {
    await prisma.role.upsert({
      where: { tenantId_code: { tenantId: 'global', code: role.code } },
      update: { name: role.name, description: role.description },
      create: {
        code: role.code,
        name: role.name,
        description: role.description,
        isSystem: true,
        tenantId: null,
      },
    });
  }
  console.log(`✓ Seeded ${SYSTEM_ROLES.length} system roles.`);

  // 3. Seed Super Admin
  const superAdminEmail = process.env.INITIAL_SUPER_ADMIN_EMAIL || 'superadmin@nexorahr.com';
  const superAdminPassword = process.env.INITIAL_SUPER_ADMIN_PASSWORD || 'NexoraSuperAdmin#2026!';
  const hashedPassword = await argon2.hash(superAdminPassword, { type: argon2.argon2id });

  const superAdmin = await prisma.user.upsert({
    where: { email: superAdminEmail },
    update: { isSuperAdmin: true, status: 'ACTIVE', emailVerified: true },
    create: {
      email: superAdminEmail,
      passwordHash: hashedPassword,
      firstName: 'Nexora',
      lastName: 'SuperAdmin',
      isSuperAdmin: true,
      emailVerified: true,
      status: 'ACTIVE',
    },
  });
  console.log(`✓ Seeded platform super admin user: ${superAdmin.email}`);

  // 4. Seed Demo Tenant
  const demoTenant = await prisma.tenant.upsert({
    where: { slug: 'demo' },
    update: {},
    create: {
      name: 'Nexora Demo Corporation',
      slug: 'demo',
      status: 'ACTIVE',
      plan: 'ENTERPRISE',
      timezone: 'Asia/Kolkata',
      currency: 'INR',
    },
  });
  console.log(`✓ Seeded demo tenant: ${demoTenant.name} (${demoTenant.slug})`);

  // 5. Seed Demo Organization & Branch & Departments
  const demoOrg = await prisma.organisation.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'NEXORA-IN' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Nexora Technologies India Pvt Ltd',
      code: 'NEXORA-IN',
      taxId: 'AAACN1234F',
      pan: 'AAACN1234F',
      gstin: '27AAACN1234F1Z5',
      currency: 'INR',
      fiscalYearStart: 4,
    },
  });

  const demoBranch = await prisma.branch.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'BLR-HQ' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      organisationId: demoOrg.id,
      name: 'Bangalore Head Office',
      code: 'BLR-HQ',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      isHeadquarters: true,
    },
  });

  const engineeringDept = await prisma.department.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'ENG' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      organisationId: demoOrg.id,
      name: 'Engineering',
      code: 'ENG',
    },
  });

  const hrDept = await prisma.department.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'HR' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      organisationId: demoOrg.id,
      name: 'Human Resources',
      code: 'HR',
    },
  });

  const financeDept = await prisma.department.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'FIN' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      organisationId: demoOrg.id,
      name: 'Finance & Accounts',
      code: 'FIN',
    },
  });

  // Designations
  const ceoDesig = await prisma.designation.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'CEO' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Chief Executive Officer',
      code: 'CEO',
      level: 10,
    },
  });

  const emDesig = await prisma.designation.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'EM' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Engineering Manager',
      code: 'EM',
      level: 7,
    },
  });

  const sdeDesig = await prisma.designation.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'SR-SWE' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Senior Full Stack Engineer',
      code: 'SR-SWE',
      level: 5,
    },
  });

  const hrLeadDesig = await prisma.designation.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'HR-LEAD' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Head of People & Culture',
      code: 'HR-LEAD',
      level: 7,
    },
  });

  // Job Grades
  const gradeM1 = await prisma.jobGrade.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'M1' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Management Level 1',
      code: 'M1',
      level: 7,
      minSalary: 1800000,
      maxSalary: 3000000,
    },
  });

  const gradeE2 = await prisma.jobGrade.upsert({
    where: { tenantId_code: { tenantId: demoTenant.id, code: 'E2' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      name: 'Professional Level 2',
      code: 'E2',
      level: 5,
      minSalary: 1200000,
      maxSalary: 2000000,
    },
  });

  // 6. Seed Demo Company Admin User
  const demoAdminEmail = 'admin@demo.nexorahr.com';
  const demoAdminPass = await argon2.hash('DemoAdmin#2026!', { type: argon2.argon2id });

  const demoUser = await prisma.user.upsert({
    where: { email: demoAdminEmail },
    update: {},
    create: {
      email: demoAdminEmail,
      passwordHash: demoAdminPass,
      firstName: 'Sarah',
      lastName: 'Jenkins',
      emailVerified: true,
      status: 'ACTIVE',
    },
  });

  await prisma.userTenantMembership.upsert({
    where: { userId_tenantId: { userId: demoUser.id, tenantId: demoTenant.id } },
    update: {},
    create: {
      userId: demoUser.id,
      tenantId: demoTenant.id,
      status: 'ACTIVE',
    },
  });

  // Fetch COMPANY_ADMIN role and map it
  const companyAdminRole = await prisma.role.findFirst({
    where: { code: 'COMPANY_ADMIN', tenantId: null },
  });

  if (companyAdminRole) {
    await prisma.userRoleMapping.upsert({
      where: {
        userId_tenantId_roleId: {
          userId: demoUser.id,
          tenantId: demoTenant.id,
          roleId: companyAdminRole.id,
        },
      },
      update: {},
      create: {
        userId: demoUser.id,
        tenantId: demoTenant.id,
        roleId: companyAdminRole.id,
      },
    });
  }

  // 7. Seed Demo Employees (Sarah -> Rajesh -> Priya, and Sarah -> Amit)
  const sarahEmployee = await prisma.employee.upsert({
    where: { tenantId_employeeNumber: { tenantId: demoTenant.id, employeeNumber: 'NEX-0001' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      userId: demoUser.id,
      employeeNumber: 'NEX-0001',
      firstName: 'Sarah',
      lastName: 'Jenkins',
      displayName: 'Sarah Jenkins',
      workEmail: 'sarah.jenkins@demo.nexorahr.com',
      personalEmail: 'sarah.jenkins@gmail.com',
      phone: '+91 98765 43210',
      joiningDate: new Date('2024-01-15'),
      status: 'ACTIVE',
      employmentType: 'FULL_TIME',
      workModel: 'HYBRID',
      departmentId: engineeringDept.id,
      designationId: ceoDesig.id,
      branchId: demoBranch.id,
      panNumber: 'ABCDE1234F',
      uanNumber: '100987654321',
      taxRegime: 'NEW',
      bankName: 'HDFC Bank',
      accountNumber: '50100234567890',
      ifscCode: 'HDFC0000123',
      accountHolderName: 'Sarah Jenkins',
    },
  });

  const rajeshEmployee = await prisma.employee.upsert({
    where: { tenantId_employeeNumber: { tenantId: demoTenant.id, employeeNumber: 'NEX-0002' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      employeeNumber: 'NEX-0002',
      firstName: 'Rajesh',
      lastName: 'Kumar',
      displayName: 'Rajesh Kumar',
      workEmail: 'rajesh.kumar@demo.nexorahr.com',
      phone: '+91 98450 11223',
      joiningDate: new Date('2024-03-01'),
      status: 'ACTIVE',
      employmentType: 'FULL_TIME',
      workModel: 'HYBRID',
      departmentId: engineeringDept.id,
      designationId: emDesig.id,
      jobGradeId: gradeM1.id,
      branchId: demoBranch.id,
      reportingManagerId: sarahEmployee.id,
      panNumber: 'BKLPK4567M',
      uanNumber: '100876543210',
      taxRegime: 'NEW',
      bankName: 'ICICI Bank',
      accountNumber: '000105001234',
      ifscCode: 'ICIC0000001',
      accountHolderName: 'Rajesh Kumar',
    },
  });

  const priyaEmployee = await prisma.employee.upsert({
    where: { tenantId_employeeNumber: { tenantId: demoTenant.id, employeeNumber: 'NEX-0003' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      employeeNumber: 'NEX-0003',
      firstName: 'Priya',
      lastName: 'Sharma',
      displayName: 'Priya Sharma',
      workEmail: 'priya.sharma@demo.nexorahr.com',
      phone: '+91 97410 88990',
      joiningDate: new Date('2025-06-15'),
      status: 'ACTIVE',
      employmentType: 'FULL_TIME',
      workModel: 'REMOTE',
      departmentId: engineeringDept.id,
      designationId: sdeDesig.id,
      jobGradeId: gradeE2.id,
      branchId: demoBranch.id,
      reportingManagerId: rajeshEmployee.id,
      panNumber: 'AYYPS9988D',
      uanNumber: '100765432109',
      taxRegime: 'NEW',
      bankName: 'State Bank of India',
      accountNumber: '30456789012',
      ifscCode: 'SBIN0001234',
      accountHolderName: 'Priya Sharma',
    },
  });

  const amitEmployee = await prisma.employee.upsert({
    where: { tenantId_employeeNumber: { tenantId: demoTenant.id, employeeNumber: 'NEX-0004' } },
    update: {},
    create: {
      tenantId: demoTenant.id,
      employeeNumber: 'NEX-0004',
      firstName: 'Amit',
      lastName: 'Patel',
      displayName: 'Amit Patel',
      workEmail: 'amit.patel@demo.nexorahr.com',
      phone: '+91 91234 56789',
      joiningDate: new Date('2025-09-01'),
      status: 'PROBATION',
      employmentType: 'FULL_TIME',
      workModel: 'ON_SITE',
      departmentId: hrDept.id,
      designationId: hrLeadDesig.id,
      jobGradeId: gradeM1.id,
      branchId: demoBranch.id,
      reportingManagerId: sarahEmployee.id,
      panNumber: 'CPZPP7766A',
      uanNumber: '100654321098',
      taxRegime: 'NEW',
      bankName: 'Axis Bank',
      accountNumber: '918020012345678',
      ifscCode: 'UTIB0000123',
      accountHolderName: 'Amit Patel',
    },
  });

  // Seed Timeline Events for Sarah and Rajesh
  await prisma.employeeTimeline.createMany({
    data: [
      {
        tenantId: demoTenant.id,
        employeeId: sarahEmployee.id,
        eventType: 'JOINED',
        title: 'Joined as Chief Executive Officer',
        effectiveDate: new Date('2024-01-15'),
        newValue: 'ACTIVE',
      },
      {
        tenantId: demoTenant.id,
        employeeId: rajeshEmployee.id,
        eventType: 'JOINED',
        title: 'Joined as Engineering Manager',
        effectiveDate: new Date('2024-03-01'),
        newValue: 'ACTIVE',
      },
      {
        tenantId: demoTenant.id,
        employeeId: priyaEmployee.id,
        eventType: 'JOINED',
        title: 'Joined as Senior Full Stack Engineer',
        effectiveDate: new Date('2025-06-15'),
        newValue: 'ACTIVE',
      },
    ],
    skipDuplicates: true,
  });

  console.log(`✓ Seeded demo tenant admin: ${demoUser.email} (Password: DemoAdmin#2026!)`);
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
