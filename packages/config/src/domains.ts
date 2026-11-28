/**
 * ATS AI — Multi-Subdomain Architecture Constants
 * Handles environment-driven domain resolution for Localhost, Staging, and Production.
 */

declare const process: {
  env?: Record<string, string | undefined>;
};

const getEnv = (key: string): string | undefined => {
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key];
  }
  return undefined;
};

const isProd = getEnv('NODE_ENV') === 'production';

export const DOMAINS = {
  // 1. Marketing & Public Solutions
  marketing: getEnv('NEXT_PUBLIC_MARKETING_URL') || (isProd ? 'https://atsai.pro' : 'http://localhost:3000'),

  // 2. Authenticated HRMS & Company Workspace
  app: getEnv('NEXT_PUBLIC_APP_URL') || (isProd ? 'https://app.atsai.pro' : 'http://localhost:3000/dashboard'),

  // 3. Public Candidate Experience & Career Portal
  careers: getEnv('NEXT_PUBLIC_CAREERS_URL') || (isProd ? 'https://careers.atsai.pro' : 'http://localhost:3000/recruitment'),

  // 4. Core Backend API
  api: getEnv('NEXT_PUBLIC_API_URL') || (isProd ? 'https://api.atsai.pro' : 'http://localhost:4000'),

  // 5. Multi-Tenant Platform Administration
  admin: getEnv('NEXT_PUBLIC_ADMIN_URL') || (isProd ? 'https://admin.atsai.pro' : 'http://localhost:3000/settings'),
} as const;

export type DomainConfig = typeof DOMAINS;
