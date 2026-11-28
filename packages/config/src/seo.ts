/**
 * ATS AI — Search Engine Optimization & Social Sharing Metadata
 */

export const SEO = {
  titleTemplate: '%s | ATS AI — Enterprise HRMS & AI-Powered ATS',
  defaultTitle: 'ATS AI — One Platform. Every Talent Journey.',
  defaultDescription:
    'Next-generation AI-powered applicant tracking system, human resource management, automated payroll, attendance, performance, and workforce intelligence.',
  canonical: 'https://atsai.pro',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://atsai.pro',
    siteName: 'ATS AI',
    title: 'ATS AI — One Platform. Every Talent Journey.',
    description:
      'Discover, recruit, onboard, manage, and pay your global workforce with enterprise AI precision.',
    images: [
      {
        url: 'https://atsai.pro/og-image.png',
        width: 1200,
        height: 630,
        alt: 'ATS AI — AI-Powered Talent Acquisition & Human Capital Management Platform',
      },
    ],
  },
  twitter: {
    handle: '@atsaipro',
    site: '@atsaipro',
    cardType: 'summary_large_image',
  },
  keywords: [
    'ATS AI',
    'Applicant Tracking System',
    'AI Recruitment',
    'HRMS',
    'Human Capital Management',
    'Payroll Automation',
    'Attendance Tracking',
    'Field Service Management',
    'Multi-Tenant HR SaaS',
  ],
} as const;

export type SeoConfig = typeof SEO;
