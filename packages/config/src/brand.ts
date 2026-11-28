/**
 * ATS AI — Official Brand Identity Constants
 * Canonical Domain: https://atsai.pro
 */

export const BRAND = {
  name: 'ATS AI',
  shortName: 'ATS AI',
  legalName: 'ATS AI Technologies Inc.',
  category: 'AI-Powered Applicant Tracking System & Human Capital Management Platform',
  tagline: 'One Platform. Every Talent Journey.',
  secondaryTagline: 'From Hiring to Retirement. Everything HR, Connected.',
  description:
    'ATS AI is a next-generation, enterprise-ready, AI-powered talent acquisition and human resource management platform designed to manage the complete employee lifecycle.',
  primaryDomain: 'https://atsai.pro',
  supportEmail: 'support@atsai.pro',
  careersEmail: 'careers@atsai.pro',
  noreplyEmail: 'noreply@atsai.pro',
  contactEmail: 'contact@atsai.pro',
  colors: {
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    accentBlue: '#60A5FA',
    surface: '#FAF9F5',
    background: '#F3F2EA',
    darkNavy: '#0F172A',
    darkHeader: '#0B132B',
  },
  social: {
    twitter: 'https://twitter.com/atsaipro',
    linkedin: 'https://linkedin.com/company/ats-ai',
    github: 'https://github.com/sabledattatray/atsai-hr',
  },
} as const;

export type BrandConfig = typeof BRAND;
