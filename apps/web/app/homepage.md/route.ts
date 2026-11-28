import { NextResponse } from 'next/server';
import { BRAND } from '@atsai/config';

export function GET() {
  const baseUrl = BRAND.primaryDomain;
  const markdown = `# ${BRAND.name} — ${BRAND.tagline}

${BRAND.description}

## Multi-Subdomain Cloud Architecture
- **Employer Portal**: \`app.atsai.pro\` — HRMS, Roster & Payroll
- **Candidate Portal**: \`careers.atsai.pro\` — Job Applications & Offers
- **Backend API**: \`api.atsai.pro\` — NestJS & PostgreSQL
- **Super Admin**: \`admin.atsai.pro\` — Multi-Tenant Governance

## Core Capabilities
1. **AI-Powered ATS & Recruitment** ([/recruitment](${baseUrl}/recruitment)) — Intelligent candidate scoring, resume parsing, interview scheduling, and automated offer letter dispatch.
2. **End-to-End Onboarding Radar** ([/recruitment/onboarding](${baseUrl}/recruitment/onboarding)) — 6-stage parcel-delivery tracking from interview to Day 1 induction, with Jamf MDM laptop dispatch telemetry.
3. **Workforce & Field Operations** ([/field-service](${baseUrl}/field-service)) — Real-time shift coverage, technician dispatch radar, live GPS vectors, and automated overtime tracking.
4. **Automated Payroll & Statutory** ([/payroll](${baseUrl}/payroll)) — India-first statutory compliance (PF, ESI, TDS, PT) with configurable pay frequency and automated payslips.
5. **Performance & 360° Appraisals** ([/performance](${baseUrl}/performance)) — H2 appraisal scorecards, peer feedback, OKR alignment, and transparent promotional ladders.
6. **Multi-Tenant Enterprise Security** ([/settings/roles](${baseUrl}/settings/roles)) — 19 granular RBAC roles, tenant schema isolation, audit logging, and encrypted sessions.

## Company, Contact & Legal
- **Organization**: ${BRAND.legalName}
- **Email**: [${BRAND.contactEmail}](mailto:${BRAND.contactEmail}) | Support: [${BRAND.supportEmail}](mailto:${BRAND.supportEmail})
- **Phone**: [+1 (415) 890-4200](tel:+14158904200)
- **Pages**: [About](${baseUrl}/about) · [Contact](${baseUrl}/contact) · [Terms](${baseUrl}/terms) · [Privacy](${baseUrl}/privacy)
- **Profiles**: [GitHub](${BRAND.social.github}) · [LinkedIn](${BRAND.social.linkedin}) · [X](${BRAND.social.twitter})
`;

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Vary: 'Accept',
      Link: `</llms.txt>; rel="alternate"; type="text/plain", </homepage.md>; rel="alternate"; type="text/markdown", </.well-known/mcp/server-card.json>; rel="describedby"; type="application/json"`,
    },
  });
}
