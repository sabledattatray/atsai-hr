# MASTER IMPLEMENTATION PROMPT — ATS AI BRANDING & DOMAIN INTEGRATION

## Project Identity

**Product Name:** ATS AI  
**Primary Domain:** https://atsai.pro  
**Product Category:** AI-Powered Applicant Tracking System (ATS), Human Resource Management System (HRMS), and Human Capital Management (HCM) Platform.

**Tagline:** One Platform. Every Talent Journey.

**Product Positioning:**

ATS AI is a next-generation, enterprise-ready, AI-powered talent acquisition and human resource management platform designed to manage the complete employee lifecycle — from workforce planning and job publishing to recruitment, candidate selection, onboarding, employee management, payroll, performance, workforce analytics, compliance, and employee exit.

The platform must be designed as a premium, scalable, secure, multi-tenant SaaS product.

---

# 1. PRIMARY OBJECTIVE

I own the domain:

https://atsai.pro

I want to use this domain as the official brand and primary domain for the entire HRMS project.

The existing project may contain the previous name NEXORA HR or other placeholder branding.

Your responsibility is to completely transition the project to:

**ATS AI**

Do not simply rename the application title. Perform a complete branding, architecture configuration, domain integration, environment configuration, SEO, deployment, and documentation update.

IMPORTANT:

- Preserve all existing working functionality.
- Do not unnecessarily rebuild working modules.
- Do not delete existing data, database schemas, migrations, APIs, or features.
- Do not introduce breaking changes without documenting and justifying them.
- Maintain a professional enterprise-grade architecture.
- Ensure all branding and domain configuration is centralized and environment-driven.

Before making changes, inspect the entire repository and prepare an implementation plan.

# 2. OFFICIAL BRANDING SYSTEM

Use the following brand identity throughout the application.

Product name: ATS AI

Full product description:

ATS AI — AI-Powered Talent Acquisition & Human Resource Management Platform.

Tagline:

One Platform. Every Talent Journey.

Secondary tagline:

From Hiring to Retirement. Everything HR, Connected.

Brand positioning:

- AI-powered recruitment.
- Intelligent candidate management.
- Enterprise HRMS.
- Employee lifecycle management.
- Workforce intelligence.
- Automated HR operations.
- Payroll and compliance management.
- Employee self-service.

Do not position ATS AI as only a resume screening tool or recruitment website. It must represent the complete HRMS and HCM ecosystem.

## Brand personality

The brand must communicate:

- Enterprise credibility.
- Innovation.
- Intelligence.
- Security.
- Trust.
- Productivity.
- Simplicity.
- Professionalism.
- Modern technology.

## Visual identity

Create a distinctive premium visual identity.

Design direction:

- Modern enterprise SaaS.
- Minimalist but sophisticated.
- Premium dashboard experience.
- Consistent typography.
- Carefully designed spacing.
- High-quality icons.
- Subtle gradients where appropriate.
- Refined borders and shadows.
- Smooth transitions.
- Accessible contrast.
- Responsive layouts.

Take inspiration from the product experience of Linear, Stripe, Rippling, Deel, and Ramp, but create an original identity.

Do not copy their logos, interfaces, or brand assets.

## Logo requirements

Create an original ATS AI logo.

The logo should:

- Clearly communicate ATS AI.
- Work on light and dark backgrounds.
- Be recognizable at small sizes.
- Support horizontal and compact icon-only variants.
- Work in navigation, authentication screens, dashboards, emails, and favicons.
- Be suitable for a professional B2B SaaS company.

Create or update:

- Primary logo.
- Secondary logo.
- Icon mark.
- Favicon.
- Browser application icon.
- Social sharing image.
- Login screen branding.

Store brand assets in a centralized public assets directory.

Do not use random internet logos or temporary placeholder graphics.

# 3. DOMAIN ARCHITECTURE

Use the following domain structure.

| Purpose | Domain |
|---|---|
| Main website | https://atsai.pro |
| Application portal | https://app.atsai.pro |
| Candidate careers portal | https://careers.atsai.pro |
| API backend | https://api.atsai.pro |
| Platform administration | https://admin.atsai.pro |

## Domain responsibilities

### atsai.pro

The primary marketing and public website.

It should include:

- Product overview.
- Platform features.
- Recruitment and ATS features.
- HRMS features.
- AI capabilities.
- Employee lifecycle management.
- Industry solutions.
- Security and compliance.
- Pricing.
- Contact and demo request.
- Login.
- Register.
- Documentation.
- Blog and product updates.

### app.atsai.pro

The primary authenticated application.

It should contain:

- Company dashboard.
- HR dashboard.
- Recruiter workspace.
- Manager workspace.
- Employee self-service portal.
- Payroll and finance modules.
- Attendance and leave management.
- Performance management.
- Reports and analytics.
- Organisation administration.

### careers.atsai.pro

Public-facing candidate experience.

It should contain:

- Public job listings.
- Job search.
- Job detail pages.
- Candidate registration.
- Candidate login.
- Resume submission.
- Job applications.
- Application status tracking.
- Interview scheduling.
- Offer management.
- Candidate profile.

The candidate portal must support individual company career pages and employer-specific branding.

### api.atsai.pro

Backend API service.

It should expose versioned API endpoints, initially:

/api/v1/

Requirements:

- Secure authentication.
- Role-based authorization.
- Tenant isolation.
- Request validation.
- Rate limiting.
- API documentation.
- Error handling.
- Health checks.
- Audit logging.

### admin.atsai.pro

Platform-level administration.

It should be restricted to authorized ATS AI platform administrators.

It must provide:

- Tenant management.
- Subscription management.
- Platform configuration.
- Feature entitlements.
- System monitoring.
- Usage analytics.
- Support administration.
- Audit records.
- Platform security controls.

Do not expose platform administration to ordinary company administrators.

# 4. CENTRALIZED CONFIGURATION

Create a centralized application configuration.

Suggested structure:

/packages/config/
  brand.ts
  domains.ts
  environment.ts
  seo.ts
  navigation.ts
  permissions.ts

Example brand configuration:

export const BRAND = {
  name: "ATS AI",
  shortName: "ATS AI",
  tagline: "One Platform. Every Talent Journey.",
  description:
    "AI-powered talent acquisition and enterprise human resource management platform.",
  website: "https://atsai.pro",
};

Example domain configuration:

export const DOMAINS = {
  marketing: "https://atsai.pro",
  app: "https://app.atsai.pro",
  careers: "https://careers.atsai.pro",
  api: "https://api.atsai.pro",
  admin: "https://admin.atsai.pro",
};

These are examples. Adapt them to the existing architecture.

Never scatter hardcoded domain names throughout application components.

Use environment-specific configuration for:

- Development.
- Testing.
- Staging.
- Production.

Local development must continue working without requiring production DNS.

# 5. APPLICATION BRANDING UPDATES

Inspect the entire codebase and replace old branding consistently.

Check:

- Page titles.
- Browser metadata.
- Navigation.
- Sidebar.
- Headers.
- Login pages.
- Registration pages.
- Dashboard.
- Loading screens.
- Error screens.
- Email templates.
- Notification templates.
- PDF documents.
- Exported Excel files.
- Generated reports.
- Candidate communications.
- Offer letters.
- Employee documents.
- Footer.
- Documentation.
- README.
- GitHub repository references.
- Environment examples.
- Deployment configuration.

Search for old brand names, logos, URLs, and placeholder references.

Do not blindly replace strings inside historical database records, migration history, or unrelated third-party dependencies.

Maintain a migration and compatibility strategy wherever an existing setting or identifier depends on the old name.

# 6. AUTHENTICATION AND CROSS-SUBDOMAIN SECURITY

Implement a secure authentication architecture across the application.

Required considerations:

- Secure session management.
- HttpOnly cookies.
- Secure cookies in production.
- Appropriate SameSite configuration.
- Refresh-token rotation where applicable.
- CSRF protection.
- Session expiration.
- Session revocation.
- MFA support.
- Login rate limiting.
- Password reset.
- Email verification.
- Account lockout policies.
- Tenant-aware authorization.

Do not automatically share authentication cookies across every subdomain without evaluating the security implications.

Prefer a secure centralized identity/session architecture.

If cross-subdomain cookies are required, document the cookie domain, SameSite, Secure, CSRF, and session-isolation decisions.

The candidate portal must not gain access to employer or employee data.

The admin portal must have separate privileged authorization.

# 7. MULTI-TENANT ARCHITECTURE

ATS AI must support multiple independent organizations.

Each company must have:

- Its own tenant.
- Its own employees.
- Its own recruiters.
- Its own candidates and applications.
- Its own job listings.
- Its own HR configurations.
- Its own payroll settings.
- Its own documents.
- Its own permissions.
- Its own reports.
- Its own branding options.

Implement tenant isolation consistently in the backend and database.

Never rely only on frontend filtering to enforce tenant boundaries.

Every protected operation must verify tenant ownership and user permissions.

Support company-specific career pages and configurable employer branding.

# 8. MARKETING WEBSITE

Create a high-quality public website at atsai.pro.

Required pages:

1. Home.
2. About ATS AI.
3. Platform Overview.
4. Applicant Tracking System.
5. AI Recruitment.
6. Job Posting and Distribution.
7. Candidate Management.
8. Interview Management.
9. Employee Onboarding.
10. Core HRMS.
11. Attendance Management.
12. Leave Management.
13. Payroll Management.
14. Performance Management.
15. Workforce Analytics.
16. Employee Self-Service.
17. Compliance.
18. Integrations.
19. Security.
20. Pricing.
21. Contact.
22. Request a Demo.
23. Login.
24. Register.
25. Privacy Policy.
26. Terms and Conditions.

The home page must clearly communicate that ATS AI handles the complete employee lifecycle.

Suggested homepage headline:

"Your Entire Workforce. One Intelligent Platform."

Suggested supporting text:

"From discovering exceptional talent to managing your entire workforce, ATS AI brings recruitment, HR operations, payroll, performance, and workforce intelligence together in one powerful platform."

Primary CTA:

Get Started

Secondary CTA:

Book a Demo

Avoid fabricated testimonials, fake customer logos, invented statistics, and unverified certifications.

# 9. COMPLETE HRMS FUNCTIONALITY

Preserve and implement the complete HRMS product vision.

The following modules must remain part of the ATS AI roadmap and architecture:

## Talent acquisition

- Workforce planning.
- Manpower requisitions.
- Job creation.
- Job publishing.
- Career portal.
- Candidate management.
- Resume parsing.
- Candidate screening.
- Interview scheduling.
- Interview feedback.
- Recruitment pipelines.
- Offer management.
- Hiring analytics.

## Employee lifecycle

- Preboarding.
- Onboarding.
- Employee master data.
- Employee documents.
- Organisation structure.
- Department management.
- Designations.
- Employee transfers.
- Promotions.
- Employee history.
- Employee self-service.
- Exit management.
- Full and final settlement.
- Alumni management.

## Workforce operations

- Attendance.
- Leave.
- Shift management.
- Roster planning.
- Holiday calendars.
- Timesheets.
- Overtime.
- Regularization.
- Remote workforce support.

## Payroll and finance

- Salary structures.
- Compensation management.
- Payroll processing.
- Payslips.
- Deductions.
- Reimbursements.
- Expense management.
- Tax declarations.
- Statutory configuration.
- Payroll reports.

## Performance and engagement

- Goals.
- KPIs.
- Performance reviews.
- Appraisals.
- Feedback.
- Employee engagement.
- Surveys.
- Learning and development.
- Training management.

## Enterprise operations

- HR helpdesk.
- Employee grievances.
- Document management.
- Asset management.
- IT onboarding and offboarding.
- Travel requests.
- Policy management.
- Compliance.
- Audit logs.
- Analytics.
- Workflow automation.

## AI capabilities

Implement AI as an assistive layer, not an uncontrolled decision-maker.

Potential capabilities:

- Resume summarization.
- Job description generation.
- Candidate-job matching.
- Interview question suggestions.
- Recruitment analytics.
- HR knowledge assistant.
- Employee policy assistant.
- HR report generation.
- Workforce trend analysis.
- Natural language analytics.

AI must not independently make final hiring, termination, promotion, compensation, or other high-impact employment decisions.

AI outputs must be reviewable, explainable where appropriate, and subject to permissions.

# 10. TECHNICAL ARCHITECTURE

Retain the established technology stack unless a documented technical reason requires a change.

Preferred stack:

Frontend:
- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Radix UI.
- TanStack Query.
- TanStack Table.
- React Hook Form.
- Zod.
- Recharts.

Backend:
- Node.js LTS.
- NestJS.
- TypeScript.
- REST APIs.
- OpenAPI/Swagger.

Database:
- PostgreSQL.
- Prisma ORM.

Infrastructure:
- Redis.
- BullMQ.
- Docker.
- Docker Compose.
- Nginx.
- GitHub Actions.

Use a modular monolith initially, with clear domain boundaries and the ability to evolve into distributed services when justified.

Do not introduce microservices merely for architectural appearance.

# 11. SEO AND PUBLIC BRAND IDENTITY

Configure the main website for professional SEO.

Requirements:

- Correct title and metadata.
- Unique meta descriptions.
- Canonical URLs.
- XML sitemap.
- robots.txt.
- Open Graph metadata.
- Twitter/X cards.
- Organization structured data.
- SoftwareApplication structured data where appropriate.
- Breadcrumb structured data.
- Proper heading hierarchy.
- Semantic HTML.
- Optimized images.
- Fast page performance.
- Mobile-first responsive design.
- Accessible navigation.

The official canonical brand website must be:

https://atsai.pro

Ensure metadata does not accidentally identify staging or development domains as production canonical URLs.

Do not index private dashboards, authenticated application pages, admin interfaces, or internal API endpoints.

# 12. EMAIL AND NOTIFICATION BRANDING

All system-generated communications must use ATS AI branding.

Examples:

- Welcome email.
- Registration confirmation.
- Password reset.
- Email verification.
- Job application confirmation.
- Interview invitation.
- Interview reminder.
- Offer notification.
- Onboarding notification.
- Attendance alert.
- Leave approval.
- Payroll notification.
- Payslip availability.
- Employee exit notification.

Use configurable production email settings.

Suggested sender identities:

- noreply@atsai.pro
- support@atsai.pro
- careers@atsai.pro

These are proposed addresses, not assumed existing mailboxes. Configure them only after the corresponding email accounts or provider identities are created and verified.

Use branded responsive email templates.

# 13. HOSTINGER DEPLOYMENT

The production environment will be hosted through Hostinger.

Design the deployment architecture with the actual hosting plan capabilities in mind.

Do not assume ordinary shared hosting supports Docker, Node.js workers, PostgreSQL, Redis, or background processes.

Prefer a Hostinger VPS or another compatible server environment.

Suggested deployment:

Internet
   |
   v
Nginx Reverse Proxy
   |
   +---- atsai.pro ------ Marketing Website
   |
   +---- app.atsai.pro -- Main Application
   |
   +---- careers.atsai.pro -- Candidate Portal
   |
   +---- admin.atsai.pro -- Platform Administration
   |
   +---- api.atsai.pro -- NestJS API
                              |
                              +-- PostgreSQL
                              +-- Redis
                              +-- Background Workers
                              +-- Scheduler
                              +-- Private File Storage

Configure:

- DNS records.
- A/AAAA records where applicable.
- CNAME records where appropriate.
- SSL certificates.
- HTTPS redirection.
- Reverse proxy.
- Secure HTTP headers.
- Environment variables.
- Database connectivity.
- Redis connectivity.
- Background workers.
- Scheduled jobs.
- Health checks.
- Logging.
- Backups.
- Restore procedures.

Never commit production secrets or credentials to GitHub.

Create deployment documentation for the exact Hostinger environment.

# 14. GITHUB AND CI/CD

Update repository identity and documentation to ATS AI.

Suggested repository name:

atsai-hrms

Suggested repository description:

AI-powered enterprise HRMS and ATS platform for recruitment, employee management, payroll, attendance, performance, and workforce intelligence.

Update:

- README.md.
- CONTRIBUTING.md.
- LICENSE where applicable.
- .env.example.
- Architecture documentation.
- Deployment documentation.
- API documentation.
- Database documentation.
- Development setup.
- GitHub Actions workflows.

Set up CI/CD for:

- Linting.
- Type checking.
- Unit tests.
- Integration tests.
- Build validation.
- Security checks.
- Database migration validation.
- Production deployment.

Never expose production secrets in CI logs.

# 15. RESPONSIVE DESIGN AND USER EXPERIENCE

The platform must work on:

- 320px mobile screens.
- 375px mobile screens.
- 768px tablets.
- 1024px laptops.
- 1440px desktops.
- 1920px large displays.

Provide:

- Responsive dashboards.
- Mobile-friendly navigation.
- Responsive tables.
- Mobile filters.
- Touch-friendly controls.
- Accessible forms.
- Loading states.
- Empty states.
- Error states.
- Success feedback.
- Confirmation dialogs.
- Search and filtering.
- Keyboard accessibility.

The interface should feel like a polished enterprise SaaS product, not a generic admin template.

# 16. SECURITY AND COMPLIANCE

Implement:

- Strong password hashing.
- MFA support.
- RBAC.
- Tenant isolation.
- Audit trails.
- Encryption in transit.
- Encryption at rest where supported.
- Secure file storage.
- Malware scanning integration where available.
- File upload validation.
- Rate limiting.
- Input validation.
- Secure API authorization.
- Backup and recovery.
- Data retention policies.
- Data export and deletion workflows.
- Sensitive-data access controls.

Support India-first HR and payroll configuration while keeping statutory rules effective-dated and configurable.

Consider applicable Indian requirements, including DPDP obligations and relevant employment and payroll regulations.

Do not claim legal compliance or statutory certification without verification.

All statutory calculations must be validated by qualified professionals before production use.

# 17. IMPLEMENTATION EXECUTION PLAN

Work in the following phases.

### Phase 1 — Repository Audit

- Inspect repository structure.
- Identify existing product branding.
- Review current technology stack.
- Review all applications.
- Review existing routes.
- Review API architecture.
- Review database models.
- Review authentication.
- Review environment configuration.
- Identify technical debt.
- Prepare a migration plan.

Deliverable: BRANDING-MIGRATION-PLAN.md

### Phase 2 — Brand Foundation

- Establish ATS AI brand configuration.
- Create logo assets.
- Establish theme tokens.
- Update typography and design system.
- Update favicons.
- Update metadata.
- Update login and loading screens.
- Update navigation and footer.

Deliverable: Complete ATS AI visual identity.

### Phase 3 — Domain Architecture

- Configure domain constants.
- Configure production environment variables.
- Establish subdomain routing.
- Configure authentication and session strategy.
- Configure CORS.
- Configure secure cookies.
- Configure API base URLs.
- Configure canonical URLs.

Deliverable: DOMAIN-ARCHITECTURE.md

### Phase 4 — Application Identity Migration

- Replace old brand identity.
- Update application metadata.
- Update notifications.
- Update document templates.
- Update reports.
- Update email templates.
- Update README.
- Update deployment files.

Deliverable: Complete consistent ATS AI branding.

### Phase 5 — Website and Portal Experience

- Build or update the marketing website.
- Build or update the employer portal.
- Build or update the candidate portal.
- Build or update platform administration.
- Ensure all applications use the correct domain configuration.

Deliverable: Complete multi-portal ATS AI experience.

### Phase 6 — Production Infrastructure

- Prepare Docker configuration.
- Prepare Nginx configuration.
- Prepare production environment examples.
- Prepare database and Redis configuration.
- Prepare workers and scheduler.
- Prepare SSL and DNS documentation.
- Prepare backup and monitoring documentation.

Deliverable: HOSTINGER-DEPLOYMENT.md

### Phase 7 — Testing and Verification

Verify:

- No unwanted old branding remains.
- All routes work.
- All domains resolve when DNS is configured.
- Authentication works securely.
- Tenant boundaries are enforced.
- API requests work.
- Candidate and employer portals are isolated.
- Email templates use ATS AI identity.
- SEO metadata is correct.
- Mobile responsiveness works.
- Production builds succeed.
- Existing modules continue functioning.

Deliverable: BRANDING-AND-DOMAIN-TEST-REPORT.md

# 18. IMPORTANT IMPLEMENTATION RULES

1. First inspect the complete existing repository.
2. Never assume a feature exists without verifying it.
3. Do not overwrite working functionality unnecessarily.
4. Do not create fake integrations.
5. Do not use hardcoded production credentials.
6. Do not hardcode production domains in application components.
7. Do not compromise tenant isolation.
8. Do not weaken existing authentication.
9. Do not remove existing database records.
10. Do not claim deployment is complete until actual DNS, SSL, and server verification succeeds.
11. Do not claim email delivery is working until a real provider is configured and tested.
12. Keep all configuration documented.
13. Use reusable components.
14. Follow clean code and enterprise engineering practices.
15. Maintain tests for all critical functionality.
16. Update DEVELOPMENT-STATUS.md after every implementation phase.
17. Report incomplete tasks honestly.
18. Maintain compatibility with local development.

# 19. FINAL ACCEPTANCE CRITERIA

The project will be considered successfully migrated only when:

- ATS AI is the consistent official product identity.
- atsai.pro is configured as the canonical marketing domain.
- app.atsai.pro is configured for the employer application.
- careers.atsai.pro is configured for the candidate experience.
- api.atsai.pro is configured for the backend API.
- admin.atsai.pro is configured for platform administration.
- All domain values are environment-driven.
- All old branding references have been reviewed.
- Authentication is secure across the required applications.
- Tenant isolation remains intact.
- Existing HRMS functionality is preserved.
- SEO metadata is correct.
- Responsive design is verified.
- CI/CD is updated.
- Hostinger deployment documentation is complete.
- Automated tests pass.
- Production readiness gaps are documented.

# 20. FINAL INSTRUCTION

Treat ATS AI as a serious enterprise SaaS product intended for real companies, recruiters, HR teams, managers, and employees.

Do not create a superficial rebranding exercise.

Build a consistent, premium, secure, scalable product identity around atsai.pro.

Start with a full repository audit.

Then prepare the implementation plan.

After approval or plan review, execute the phases systematically.

Do not stop after changing the logo, application name, or website title.

The objective is to establish ATS AI as a complete AI-powered talent acquisition and human resource management platform, ready for future commercial SaaS deployment.