'use client';

import { useEffect } from 'react';
import { BRAND } from '@atsai/config';

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextNavigator extends Navigator {
  modelContext?: {
    registerTool: (tool: WebMcpTool) => void;
  };
}

export function WebMcpProvider() {
  useEffect(() => {
    if (typeof navigator === 'undefined') return;
    const nav = navigator as ModelContextNavigator;
    if (!nav.modelContext || typeof nav.modelContext.registerTool !== 'function') {
      return;
    }

    try {
      nav.modelContext.registerTool({
        name: 'get_platform_overview',
        description:
          'Get a structured overview of ATS AI (atsai.pro), including its modules, enterprise capabilities, and multi-subdomain cloud architecture.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: () => ({
          name: BRAND.name,
          legalName: BRAND.legalName,
          tagline: BRAND.tagline,
          description: BRAND.description,
          domain: BRAND.primaryDomain,
          modules: [
            'AI-Powered ATS & Recruitment (/recruitment)',
            'End-to-End Onboarding Radar (/recruitment/onboarding)',
            'Workforce & Field Operations (/field-service)',
            'Automated Payroll & Statutory (/payroll)',
            'Performance & 360 Appraisals (/performance)',
            'Multi-Tenant Enterprise Security (/settings/roles)',
          ],
          subdomains: {
            employer: 'https://app.atsai.pro',
            careers: 'https://careers.atsai.pro',
            api: 'https://api.atsai.pro',
            admin: 'https://admin.atsai.pro',
          },
        }),
      });

      nav.modelContext.registerTool({
        name: 'get_contact_details',
        description:
          'Retrieve official machine-readable contact details, support email, phone number, and legal page URLs for ATS AI.',
        inputSchema: {
          type: 'object',
          properties: {},
        },
        execute: () => ({
          organization: BRAND.legalName,
          contactEmail: BRAND.contactEmail,
          supportEmail: BRAND.supportEmail,
          careersEmail: BRAND.careersEmail,
          telephone: '+1-415-890-4200',
          pages: {
            about: `${BRAND.primaryDomain}/about`,
            contact: `${BRAND.primaryDomain}/contact`,
            terms: `${BRAND.primaryDomain}/terms`,
            privacy: `${BRAND.primaryDomain}/privacy`,
          },
          social: BRAND.social,
        }),
      });

      nav.modelContext.registerTool({
        name: 'navigate_atsai_section',
        description:
          'Resolve or navigate to a specific ATS AI platform page (dashboard, recruitment, payroll, about, contact, terms, privacy).',
        inputSchema: {
          type: 'object',
          properties: {
            section: {
              type: 'string',
              enum: [
                'dashboard',
                'recruitment',
                'onboarding',
                'payroll',
                'about',
                'contact',
                'terms',
                'privacy',
                'login',
                'register',
              ],
            },
          },
          required: ['section'],
        },
        execute: (args) => {
          const routes: Record<string, string> = {
            dashboard: '/dashboard',
            recruitment: '/recruitment',
            onboarding: '/recruitment/onboarding',
            payroll: '/payroll',
            about: '/about',
            contact: '/contact',
            terms: '/terms',
            privacy: '/privacy',
            login: '/login',
            register: '/register',
          };
          const section = String(args?.section || 'dashboard');
          const path = routes[section] || '/';
          return {
            url: `${BRAND.primaryDomain}${path}`,
            path,
          };
        },
      });
    } catch {
      // Ignore duplicate registration errors on fast refresh
    }
  }, []);

  return null;
}
