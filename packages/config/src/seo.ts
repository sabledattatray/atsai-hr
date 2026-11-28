/**
 * ATS AI — Search Engine Optimization & Social Sharing Metadata
 */

export const SEO = {
  titleTemplate: '%s | ATS AI — Enterprise HRMS & AI-Powered ATS',
  defaultTitle: 'ATS AI — One Platform. Every Talent Journey.',
  defaultDescription:
    'Next-generation AI-powered applicant tracking system (ATS), enterprise HRMS, automated payroll (PF, ESI, TDS), onboarding radar, attendance, 360 performance appraisals, and field workforce intelligence.',
  canonical: 'https://atsai.pro',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://atsai.pro',
    siteName: 'ATS AI',
    title: 'ATS AI — One Platform. Every Talent Journey.',
    description:
      'Discover, recruit, onboard, manage, and pay your global workforce with enterprise AI precision.',
  },
  twitter: {
    handle: '@atsaipro',
    site: '@atsaipro',
    cardType: 'summary_large_image',
  },
  keywords: [
    'ATS AI',
    'atsai.pro',
    'Applicant Tracking System',
    'AI Recruitment Software',
    'AI Resume Screening & Scoring',
    'Enterprise HRMS',
    'Human Capital Management Platform',
    'Employee Onboarding Software',
    'Automated Payroll Software',
    'India Statutory Payroll PF ESI TDS PT',
    'Attendance & Shift Management',
    'Field Service Workforce Tracking',
    '360 Performance Appraisal & OKRs',
    'Multi-Tenant HR SaaS',
    'Talent Acquisition Cloud',
    'Workforce Intelligence',
  ],
} as const;

export type SeoConfig = typeof SEO;
