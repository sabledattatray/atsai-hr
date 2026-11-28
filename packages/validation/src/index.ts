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
