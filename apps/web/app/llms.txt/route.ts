import { NextResponse } from 'next/server';
import { BRAND } from '@atsai/config';

export function GET() {
  const baseUrl = BRAND.primaryDomain;
  const content = `# ${BRAND.name}

> ${BRAND.tagline} — ${BRAND.description}

## Overview
${BRAND.legalName} provides an enterprise, multi-tenant AI-powered Applicant Tracking System (ATS) and Human Capital Management (HCM) platform.

## Core Modules
- [Application Portal](${baseUrl}/dashboard): Unified HR & Workforce operations dashboard
- [AI-Powered ATS & Recruitment](${baseUrl}/recruitment): Candidate scoring, resume parsing, interviews, and offers
- [Onboarding Radar](${baseUrl}/recruitment/onboarding): 6-stage employee induction and MDM device telemetry
- [Payroll & Compliance](${baseUrl}/payroll): Automated payroll runs and statutory compliance (PF, ESI, TDS, PT)
- [Performance & Appraisals](${baseUrl}/performance): H2 scorecards, OKRs, and 360-degree feedback
- [Workforce & Field Service](${baseUrl}/field-service): Shift coverage, dispatch radar, and overtime tracking

## Company & Legal
- [About ATS AI](${baseUrl}/about): Company mission and enterprise security architecture
- [Contact Us](${baseUrl}/contact): Contact ${BRAND.contactEmail}, ${BRAND.supportEmail}, or +1-415-890-4200
- [Terms of Service](${baseUrl}/terms): Platform terms and automated agent guidelines
- [Privacy Policy](${baseUrl}/privacy): Tenant isolation and data protection policy

## Machine-Readable Resources
- [Markdown Homepage](${baseUrl}/homepage.md): Clean Markdown representation of the homepage
- [MCP Server Card](${baseUrl}/.well-known/mcp/server-card.json): SEP-1649 Model Context Protocol metadata
- [Sitemap](${baseUrl}/sitemap.xml): XML sitemap
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
