export declare enum SystemRole {
    SUPER_ADMIN = "SUPER_ADMIN",
    COMPANY_ADMIN = "COMPANY_ADMIN",
    HR_ADMIN = "HR_ADMIN",
    HR_EXECUTIVE = "HR_EXECUTIVE",
    RECRUITER = "RECRUITER",
    HIRING_MANAGER = "HIRING_MANAGER",
    REPORTING_MANAGER = "REPORTING_MANAGER",
    EMPLOYEE = "EMPLOYEE",
    FINANCE_ADMIN = "FINANCE_ADMIN",
    CANDIDATE = "CANDIDATE"
}
export interface JwtPayload {
    sub: string;
    email: string;
    tenantId?: string;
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
