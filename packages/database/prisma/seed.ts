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
