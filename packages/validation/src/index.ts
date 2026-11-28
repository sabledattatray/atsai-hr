import { z } from 'zod';

// ==========================================
// Authentication Schemas
// ==========================================

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  tenantSlug: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerTenantSchema = z.object({
  companyName: z.string().min(2, 'Company name is required'),
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .max(30, 'Slug must be under 30 characters')
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  adminFirstName: z.string().min(1, 'First name is required'),
  adminLastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid business email is required'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Must contain at least one special character'),
});

export type RegisterTenantInput = z.infer<typeof registerTenantSchema>;

export const passwordResetRequestSchema = z.object({
  email: z.string().email('Valid email address is required'),
});

export const passwordResetConfirmSchema = z.object({
  token: z.string().min(1, 'Token is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters long'),
});

// ==========================================
// User & RBAC Schemas
// ==========================================

export const inviteUserSchema = z.object({
  email: z.string().email('Valid email is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  roleCodes: z.array(z.string()).min(1, 'At least one role must be assigned'),
});

export type InviteUserInput = z.infer<typeof inviteUserSchema>;

// ==========================================
// Organisation Schemas
// ==========================================

export const createDepartmentSchema = z.object({
  name: z.string().min(2, 'Department name is required'),
  code: z.string().min(2, 'Department code is required').toUpperCase(),
  organisationId: z.string().optional(),
  parentId: z.string().optional().nullable(),
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;

export const createDesignationSchema = z.object({
  name: z.string().min(2, 'Designation name is required'),
  code: z.string().min(2, 'Designation code is required').toUpperCase(),
  level: z.number().int().min(1).default(1),
});

export type CreateDesignationInput = z.infer<typeof createDesignationSchema>;

export const createBranchSchema = z.object({
  name: z.string().min(2, 'Branch name is required'),
  code: z.string().min(2, 'Branch code is required').toUpperCase(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  country: z.string().default('India'),
  postalCode: z.string().optional(),
  isHeadquarters: z.boolean().default(false),
  organisationId: z.string().optional(),
});

export type CreateBranchInput = z.infer<typeof createBranchSchema>;

export const createJobGradeSchema = z.object({
  name: z.string().min(2, 'Job Grade name is required'),
  code: z.string().min(1, 'Job Grade code is required').toUpperCase(),
  level: z.number().int().min(1).default(1),
  minSalary: z.number().optional().nullable(),
  maxSalary: z.number().optional().nullable(),
});

export type CreateJobGradeInput = z.infer<typeof createJobGradeSchema>;

// ==========================================
// Employee Master Schemas
// ==========================================

export const createEmployeeSchema = z.object({
  employeeNumber: z.string().min(1, 'Employee Number is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  displayName: z.string().optional(),
  workEmail: z.string().email('Valid work email is required'),
  personalEmail: z.string().email('Valid personal email').optional().or(z.literal('')),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  maritalStatus: z.enum(['SINGLE', 'MARRIED', 'DIVORCED', 'WIDOWED']).optional(),
  bloodGroup: z.string().optional(),

  joiningDate: z.string().min(1, 'Joining date is required'),
  status: z.enum(['ACTIVE', 'PROBATION', 'NOTICE_PERIOD', 'TERMINATED', 'RESIGNED']).default('PROBATION'),
  employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN']).default('FULL_TIME'),
  workModel: z.enum(['ON_SITE', 'REMOTE', 'HYBRID']).default('ON_SITE'),
  probationDurationDays: z.number().int().default(90).optional(),
  noticePeriodDays: z.number().int().default(30).optional(),

  departmentId: z.string().optional().nullable(),
  designationId: z.string().optional().nullable(),
  branchId: z.string().optional().nullable(),
  jobGradeId: z.string().optional().nullable(),
  costCentreId: z.string().optional().nullable(),
  reportingManagerId: z.string().optional().nullable(),

  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  emergencyContactRelation: z.string().optional(),

  // Indian Statutory
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid Indian PAN format (e.g. ABCDE1234F)').optional().or(z.literal('')),
  aadhaarNumber: z.string().optional().or(z.literal('')),
  uanNumber: z.string().regex(/^[0-9]{12}$/, 'UAN must be 12 digits').optional().or(z.literal('')),
  pfNumber: z.string().optional(),
  esiNumber: z.string().optional(),
  taxRegime: z.enum(['NEW', 'OLD']).default('NEW'),

  // Bank
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
  ifscCode: z.string().regex(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC format').optional().or(z.literal('')),
  accountHolderName: z.string().optional(),

  // Create portal login user account simultaneously
  createUserAccount: z.boolean().default(false),
  userPassword: z.string().min(8).optional(),
});

export type CreateEmployeeInput = z.infer<typeof createEmployeeSchema>;

export const updateEmployeeSchema = createEmployeeSchema.partial();
export type UpdateEmployeeInput = z.infer<typeof updateEmployeeSchema>;
