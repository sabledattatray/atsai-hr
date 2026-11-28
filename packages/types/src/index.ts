export enum SystemRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  COMPANY_ADMIN = 'COMPANY_ADMIN',
  HR_ADMIN = 'HR_ADMIN',
  HR_EXECUTIVE = 'HR_EXECUTIVE',
  RECRUITER = 'RECRUITER',
  HIRING_MANAGER = 'HIRING_MANAGER',
  REPORTING_MANAGER = 'REPORTING_MANAGER',
  EMPLOYEE = 'EMPLOYEE',
  FINANCE_ADMIN = 'FINANCE_ADMIN',
  CANDIDATE = 'CANDIDATE',
}

export interface JwtPayload {
  sub: string;            // User ID
  email: string;
  tenantId?: string;       // Current tenant context
  roles: string[];
  permissions?: string[];
  isSuperAdmin?: boolean;
  sessionId?: string;
}

export interface SessionUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string | null;
  tenantId?: string | null;
  tenantSlug?: string | null;
  tenantName?: string | null;
  roles: string[];
  permissions: string[];
  isSuperAdmin: boolean;
  employeeId?: string | null;
}

export interface ApiResponse<T = any> {
  success: boolean;
  statusCode: number;
  message?: string;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface TenantContext {
  id: string;
  slug: string;
  name: string;
  status: string;
  plan: string;
}

// ==========================================
// Core HR & Employee Types
// ==========================================

export type EmployeeStatus = 'ACTIVE' | 'PROBATION' | 'NOTICE_PERIOD' | 'TERMINATED' | 'RESIGNED';
export type EmploymentType = 'FULL_TIME' | 'PART_TIME' | 'CONTRACT' | 'INTERN';
export type WorkModel = 'ON_SITE' | 'REMOTE' | 'HYBRID';
export type TaxRegime = 'NEW' | 'OLD';

export interface EmployeeSummary {
  id: string;
  employeeNumber: string;
  firstName: string;
  lastName: string;
  displayName?: string | null;
  workEmail: string;
  phone?: string | null;
  avatarUrl?: string | null;
  status: EmployeeStatus;
  employmentType: EmploymentType;
  workModel: WorkModel;
  joiningDate: string;
  department?: { id: string; name: string; code: string } | null;
  designation?: { id: string; name: string; code: string } | null;
  branch?: { id: string; name: string; city: string } | null;
  reportingManager?: { id: string; firstName: string; lastName: string; employeeNumber: string } | null;
}

export interface EmployeeDetail extends EmployeeSummary {
  dateOfBirth?: string | null;
  gender?: string | null;
  maritalStatus?: string | null;
  bloodGroup?: string | null;
  personalEmail?: string | null;
  confirmationDate?: string | null;
  probationDurationDays?: number | null;
  noticePeriodDays?: number | null;
  emergencyContactName?: string | null;
  emergencyContactPhone?: string | null;
  emergencyContactRelation?: string | null;
  currentAddress?: any;
  permanentAddress?: any;
  panNumber?: string | null;
  aadhaarNumber?: string | null;
  uanNumber?: string | null;
  pfNumber?: string | null;
  esiNumber?: string | null;
  taxRegime: TaxRegime;
  bankName?: string | null;
  accountNumber?: string | null;
  ifscCode?: string | null;
  accountHolderName?: string | null;
  jobGrade?: { id: string; name: string; code: string; level: number } | null;
  costCentre?: { id: string; name: string; code: string } | null;
  directReports?: EmployeeSummary[];
  documents?: {
    id: string;
    title: string;
    documentType: string;
    fileUrl: string;
    fileSize?: number | null;
    uploadedAt: string;
  }[];
  timeline?: {
    id: string;
    eventType: string;
    title: string;
    previousValue?: string | null;
    newValue?: string | null;
    effectiveDate: string;
    remarks?: string | null;
  }[];
}

export interface HRDashboardStats {
  totalEmployees: number;
  activeCount: number;
  probationCount: number;
  noticeCount: number;
  departmentBreakdown: { departmentName: string; count: number }[];
  recentJoiners: EmployeeSummary[];
}
