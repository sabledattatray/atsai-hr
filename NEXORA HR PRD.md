# MASTER PRODUCT REQUIREMENTS DOCUMENT (PRD)
# NEXORA HR — ENTERPRISE HUMAN CAPITAL MANAGEMENT PLATFORM

**Product Category:** Enterprise HRMS + ATS + Workforce Management + Employee Experience Platform  
**Product Vision:** Complete Employee Lifecycle Management Ecosystem  
**Initial Market:** India  
**Future Market:** Global  
**Architecture:** Multi-Tenant SaaS-Ready  
**Development Environment:** Google Antigravity  
**Source Control:** GitHub  
**Production Hosting:** Hostinger VPS / Compatible Cloud Infrastructure  
**Document Type:** Master Product Requirements and Technical Implementation Specification  
**Priority:** Enterprise-Grade Production Application  
**Version:** 1.0

---

# 1. EXECUTIVE SUMMARY

## 1.1 Product Vision

Develop NEXORA HR, an advanced, premium, scalable, secure and fully functional Human Resource Management System (HRMS) that manages the entire employee lifecycle, from manpower planning and recruitment to onboarding, employment, performance management, payroll, compliance, employee engagement and final exit.

The application must be designed as a unified enterprise platform rather than a collection of independent HR tools.

It must serve:

- Startups.
- Small and medium businesses.
- Large enterprises.
- Corporate organisations.
- Recruitment agencies (through a future dedicated tenant type).
- Multi-location organisations.
- Organisations with multiple legal entities.
- Remote and hybrid workforces.

The initial implementation must prioritise Indian business requirements, Indian payroll, Indian employment workflows and applicable statutory compliance.

The underlying architecture must allow international expansion through configurable currencies, timezones, languages, tax rules, employment policies and localisation.

## 1.2 Main Objective

Build a platform that allows a company to manage every HR-related operation from one centralised system.

The platform must support the following complete lifecycle:

1. Organisation registration.
2. Company configuration.
3. Workforce planning.
4. Manpower requisition.
5. Job creation.
6. Job publishing.
7. Candidate registration.
8. Resume submission.
9. Candidate screening.
10. Interview scheduling.
11. Interview evaluation.
12. Candidate selection.
13. Offer generation.
14. Offer acceptance.
15. Pre-boarding.
16. Background verification.
17. Employee joining.
18. Employee onboarding.
19. Employee profile management.
20. Attendance.
21. Leave management.
22. Shift management.
23. Payroll.
24. Expenses.
25. Performance management.
26. Learning and development.
27. Employee engagement.
28. Employee helpdesk.
29. Document management.
30. Asset management.
31. Business travel.
32. Employee relations.
33. Statutory compliance.
34. Resignation.
35. Notice period.
36. Knowledge transfer.
37. Departmental clearance.
38. Asset recovery.
39. Full and final settlement.
40. Relieving and experience letters.
41. Employee account deactivation.
42. Alumni management.
43. Employee rehire.

Every module must be integrated with the central employee, organisation, permission, notification, document and workflow systems.

## 1.3 Non-Negotiable Product Requirements

- Production-quality implementation.
- No fake dashboard statistics.
- No non-functional buttons.
- No placeholder functionality presented as completed.
- No hardcoded business records.
- No frontend-only data persistence.
- No insecure role-based access implemented only in the frontend.
- No cross-tenant data access.
- No direct database exposure.
- No hardcoded statutory payroll values.
- No unprotected sensitive documents.
- No incomplete CRUD operations.
- No broken navigation.
- No unhandled API failures.
- No inaccessible mobile interfaces.
- No silent workflow failures.
- No destructive employee history overwrites.

Every feature must have actual backend logic, database persistence, validation, permission checks, audit logging and appropriate user feedback.

---

# 2. PRODUCT ARCHITECTURE

## 2.1 Application Architecture

Develop a modular monolith initially, with clearly separated business domains and the ability to extract services independently in the future.

Do not start with unnecessary microservices. A properly structured modular monolith will be easier to develop, deploy, test and maintain on Hostinger.

Recommended architecture:

Frontend:
- Next.js.
- React.
- TypeScript.
- App Router.
- Tailwind CSS.
- shadcn/ui.
- Radix UI.
- Lucide icons.
- TanStack Query.
- React Hook Form.
- Zod.
- TanStack Table.
- Recharts.

Backend:
- Node.js LTS.
- NestJS.
- TypeScript.
- REST API.
- OpenAPI / Swagger.
- Modular domain architecture.
- Background job processing.
- Event-driven internal communication.

Database:
- PostgreSQL.
- Prisma ORM.
- Database migrations.
- Proper indexes.
- Foreign keys.
- Transactions.
- Tenant isolation.

Infrastructure:
- Redis.
- BullMQ.
- Private object storage.
- Nginx reverse proxy.
- Docker.
- Docker Compose.
- GitHub Actions.
- Automated backups.
- Monitoring and logging.

## 2.2 Recommended Repository Structure

Use a monorepo managed through pnpm workspaces and Turborepo.

nexora-hr/
│
├── apps/
│   ├── web/
│   │   ├── app/
│   │   │   ├── (public)/
│   │   │   ├── (auth)/
│   │   │   ├── (super-admin)/
│   │   │   ├── (employer)/
│   │   │   ├── (hr)/
│   │   │   ├── (manager)/
│   │   │   ├── (employee)/
│   │   │   └── (candidate)/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── services/
│   │   ├── types/
│   │   └── styles/
│   │
│   └── api/
│       ├── src/
│       │   ├── auth/
│       │   ├── tenants/
│       │   ├── organisations/
│       │   ├── users/
│       │   ├── permissions/
│       │   ├── recruitment/
│       │   ├── candidates/
│       │   ├── onboarding/
│       │   ├── employees/
│       │   ├── attendance/
│       │   ├── leave/
│       │   ├── shifts/
│       │   ├── payroll/
│       │   ├── expenses/
│       │   ├── performance/
│       │   ├── learning/
│       │   ├── assets/
│       │   ├── documents/
│       │   ├── exit-management/
│       │   ├── compliance/
│       │   ├── notifications/
│       │   ├── workflows/
│       │   ├── reporting/
│       │   ├── integrations/
│       │   └── audit/
│       ├── common/
│       ├── config/
│       ├── database/
│       └── main.ts
│
├── packages/
│   ├── ui/
│   ├── types/
│   ├── validation/
│   ├── constants/
│   ├── eslint-config/
│   └── tsconfig/
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── scripts/
│   └── monitoring/
│
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── SECURITY.md
│   ├── DEPLOYMENT.md
│   └── USER_GUIDE.md
│
├── .github/
│   └── workflows/
│
├── docker-compose.yml
├── pnpm-workspace.yaml
├── turbo.json
├── package.json
├── .env.example
├── .gitignore
└── README.md

Keep modules independent, reusable and testable.

Never create one enormous component or one enormous service containing unrelated business logic.

---

# 3. USER ROLES AND ACCESS CONTROL

Implement a comprehensive Role-Based Access Control system.

## 3.1 User Types

1. Platform Super Administrator.
2. Platform Support Administrator.
3. Organisation Owner.
4. Company Administrator.
5. HR Administrator.
6. HR Executive.
7. HR Recruiter.
8. Hiring Manager.
9. Department Head.
10. Reporting Manager.
11. Payroll Administrator.
12. Finance Administrator.
13. IT Administrator.
14. Asset Administrator.
15. Compliance Officer.
16. Employee.
17. Candidate.
18. External Auditor.
19. Read-Only User.

## 3.2 RBAC Requirements

Permissions must be configurable at:

- Organisation level.
- Module level.
- Page level.
- Action level.
- Data level.
- Field level where required.

Supported actions:

- View.
- Create.
- Edit.
- Delete.
- Approve.
- Reject.
- Export.
- Import.
- Publish.
- Assign.
- Manage.
- Configure.

Support multiple roles per user.

A user can be an employee and manager simultaneously.

A user can have different permissions for different legal entities, departments or branches.

## 3.3 Data Access Policies

Examples:

Employee:
- Can view own employee profile.
- Can view own payslips.
- Can apply for leave.
- Can submit expenses.
- Can view own attendance.
- Cannot access another employee's confidential data.

Manager:
- Can view assigned reporting employees.
- Can approve assigned leave.
- Can review assigned performance records.
- Cannot view unrestricted salary information unless authorised.

HR:
- Can access authorised HR modules.
- Can manage employee lifecycle.
- Cannot access restricted grievance records without explicit permission.

Payroll:
- Can access payroll information.
- Cannot alter recruitment decisions.

Super Admin:
- Can manage platform configuration and tenants.
- Must not automatically gain unrestricted access to tenant payroll or confidential employee documents.
- Support access must be time-limited, authorised and audited.

Enforce all access restrictions on the backend.

---

# 4. COMPLETE FUNCTIONAL REQUIREMENTS

# MODULE 01 — PUBLIC WEBSITE AND CAREERS PORTAL

Develop a premium public-facing website.

Pages:

- Homepage.
- About.
- Features.
- Solutions.
- Industries.
- Contact.
- Careers.
- Job Listings.
- Job Details.
- Candidate Registration.
- Login.
- Privacy Policy.
- Terms and Conditions.
- Cookie Policy.
- Accessibility Statement.

Careers functionality:

- Published job listings.
- Job search.
- Location filtering.
- Department filtering.
- Employment type filtering.
- Experience filtering.
- Job detail pages.
- Application form.
- Resume upload.
- Candidate consent.
- Application confirmation.
- Application reference number.
- SEO-friendly job URLs.
- Job structured data.
- Social sharing.

Only published, active and non-expired positions should appear publicly.

Public APIs must expose only approved job and application information.

# MODULE 02 — ORGANISATION MANAGEMENT

Features:

- Company registration.
- Legal entity management.
- Branch management.
- Office management.
- Department management.
- Subdepartment management.
- Business unit management.
- Designation management.
- Job grade management.
- Reporting hierarchy.
- Cost centre management.
- Employee category management.
- Employment type management.
- Work model management.
- Holiday calendar.
- Financial year.
- Working hours.
- Shift policies.
- Leave policies.
- Probation policies.
- Notice period policies.
- Company branding.
- Company document repository.

Organisation settings must be configurable without modifying application code.

All changes must preserve historical relationships.

# MODULE 03 — MANPOWER PLANNING AND REQUISITION

Features:

- Workforce planning.
- Headcount budgeting.
- New position requests.
- Replacement hiring.
- Department-based requisitions.
- Vacancy count.
- Salary budget.
- Employment type.
- Job description.
- Skills.
- Experience.
- Hiring priority.
- Hiring manager.
- Recruiter assignment.
- Approval workflows.
- Requisition comments.
- Rejection reasons.
- Requisition history.

Status lifecycle:

DRAFT → SUBMITTED → MANAGER_APPROVAL → FINANCE_APPROVAL → HR_APPROVAL → APPROVED → OPEN → CLOSED.

Allow configurable approval stages and conditional routing.

# MODULE 04 — RECRUITMENT AND ATS

Candidate management:

- Candidate registration.
- Candidate profile.
- Resume upload.
- Resume parsing.
- Education history.
- Experience history.
- Skills.
- Certifications.
- Expected salary.
- Notice period.
- Current location.
- Preferred location.
- Portfolio links.
- Source tracking.
- Candidate tagging.
- Candidate notes.
- Duplicate detection.
- Talent pool.

Job management:

- Create job.
- Edit job.
- Duplicate job.
- Publish job.
- Unpublish job.
- Schedule publishing.
- Close job.
- Archive job.
- Job templates.
- Multiple job locations.
- Salary visibility.
- Application deadlines.
- Recruitment source tracking.

Application management:

- Application ID.
- Candidate-job relationship.
- Application date.
- Resume snapshot.
- Recruiter assignment.
- Screening status.
- Candidate source.
- Application notes.
- Status history.
- Withdrawal.
- Rejection.
- Reapplication rules.

Pipeline:

APPLIED → SCREENING → SHORTLISTED → ASSESSMENT → INTERVIEW → FINAL_SELECTION → OFFER_APPROVAL → OFFER_RELEASED → OFFER_ACCEPTED → PREBOARDING → JOINED.

Additional states:

REJECTED, WITHDRAWN, ON_HOLD, OFFER_DECLINED, NO_SHOW, CANCELLED.

Interview management:

- Interview rounds.
- Panel members.
- Interview availability.
- Calendar scheduling.
- Online meeting URL.
- Interview feedback.
- Scorecards.
- Rating criteria.
- Technical evaluation.
- HR evaluation.
- Manager evaluation.
- Interview rescheduling.
- Interview cancellation.
- Reminders.

Offer management:

- Offer templates.
- Dynamic placeholders.
- Salary breakup.
- CTC.
- Joining date.
- Designation.
- Reporting manager.
- Employment conditions.
- Probation.
- Notice period.
- Approval workflow.
- PDF generation.
- E-signature integration.
- Candidate acceptance.
- Offer expiry.
- Offer revision.
- Offer withdrawal.

Recruitment analytics:

- Open positions.
- Applications per position.
- Candidate conversion.
- Time to hire.
- Time to fill.
- Recruiter productivity.
- Source performance.
- Interview conversion.
- Offer acceptance rate.
- Recruitment costs.

# MODULE 05 — PRE-BOARDING AND ONBOARDING

Automatically initiate onboarding after authorised offer acceptance.

Features:

- Welcome emails.
- Candidate onboarding account.
- Personal information collection.
- Emergency contact.
- Address collection.
- Bank details.
- Statutory information.
- Identity documents.
- Education documents.
- Previous employment documents.
- Background verification.
- Document verification.
- Appointment letter.
- Policy acknowledgement.
- E-signature.
- Joining date.
- Employee ID generation.
- Department assignment.
- Designation assignment.
- Reporting manager.
- Shift assignment.
- Asset allocation.
- IT access request.
- Induction scheduling.
- Onboarding checklist.
- Task assignments.
- Joining confirmation.
- No-show tracking.

Support configurable onboarding templates by:

- Organisation.
- Legal entity.
- Department.
- Employment type.
- Job grade.
- Work location.

Do not duplicate candidate records when converting a candidate into an employee.

# MODULE 06 — CORE HR AND EMPLOYEE INFORMATION SYSTEM

Create a central Employee Master Record.

Personal information:

- Employee ID.
- Full name.
- Profile photograph.
- Personal email.
- Work email.
- Mobile number.
- Address.
- Emergency contact.
- Date of birth.
- Optional demographic information where justified and lawful.

Employment information:

- Joining date.
- Confirmation date.
- Employee status.
- Employment type.
- Legal entity.
- Department.
- Designation.
- Branch.
- Work location.
- Reporting manager.
- Cost centre.
- Job grade.
- Probation status.
- Notice period.
- Contract dates.

Professional information:

- Education.
- Work experience.
- Skills.
- Certifications.
- Training history.

Financial and statutory information:

- Salary structure reference.
- Bank details.
- PAN.
- UAN.
- ESIC information.
- Tax declarations.
- Applicable statutory identifiers.

Employee operations:

- Employee creation.
- Employee update.
- Transfer.
- Promotion.
- Demotion.
- Designation change.
- Salary revision.
- Manager change.
- Department change.
- Branch change.
- Probation extension.
- Confirmation.
- Contract renewal.
- Suspension.
- Termination.
- Resignation.
- Rehire.

Use effective-dated employment records.

Never overwrite historical salary, reporting or organisational records.

# MODULE 07 — ATTENDANCE MANAGEMENT

Features:

- Check-in.
- Check-out.
- Break management.
- Working hours.
- Late arrival.
- Early departure.
- Overtime.
- Missing punch.
- Attendance regularisation.
- Attendance correction.
- Shift attendance.
- Remote attendance.
- Field attendance.
- Geo-location attendance.
- QR attendance.
- Biometric integration.
- CSV import.
- Excel import.
- Monthly attendance register.
- Attendance calendar.
- Manager approval.
- HR approval.
- Attendance locking.
- Payroll integration.

Business rules:

- Server-side timestamps.
- Timezone-aware records.
- Grace periods.
- Shift-specific rules.
- Overnight shifts.
- Break calculations.
- Half-day rules.
- Full-day rules.
- Holiday calculations.
- Weekly offs.
- Overtime eligibility.
- Duplicate event prevention.
- Correction history.
- Attendance locking.

Every correction must retain the original attendance event and its approval history.

# MODULE 08 — LEAVE MANAGEMENT

Leave types:

- Casual Leave.
- Sick Leave.
- Earned Leave.
- Privilege Leave.
- Annual Leave.
- Compensatory Off.
- Maternity Leave.
- Paternity Leave.
- Bereavement Leave.
- Unpaid Leave.
- Custom Leave.

Features:

- Leave application.
- Leave calendar.
- Leave balances.
- Leave accrual.
- Carry forward.
- Leave expiry.
- Encashment.
- Half-day.
- Hourly leave.
- Holiday rules.
- Sandwich rules.
- Negative balance configuration.
- Probation eligibility.
- Leave cancellation.
- Leave approval.
- Rejection reasons.
- Manager delegation.
- HR override.

Approval workflow:

APPLIED → MANAGER_REVIEW → HR_REVIEW (IF CONFIGURED) → APPROVED / REJECTED.

Balance updates must occur transactionally and be reversible when an approved leave is cancelled.

# MODULE 09 — SHIFT AND ROSTER MANAGEMENT

Features:

- Shift templates.
- Shift assignments.
- Rotational shifts.
- Night shifts.
- Split shifts.
- Weekly roster.
- Monthly roster.
- Employee shift requests.
- Shift swaps.
- Approval workflow.
- Shift allowances.
- Roster conflict detection.
- Shift calendar.
- Staffing requirements.

# MODULE 10 — PAYROLL AND COMPENSATION

Build a configurable Indian payroll engine.

Compensation:

- CTC.
- Basic.
- HRA.
- Special allowance.
- Other allowances.
- Variable pay.
- Incentives.
- Bonus.
- Overtime.
- Employer contributions.
- Employee deductions.
- Reimbursements.
- Salary revision.
- Salary history.

Payroll processing:

1. Select payroll period.
2. Identify eligible employees.
3. Fetch approved attendance.
4. Calculate paid days.
5. Calculate unpaid leave.
6. Calculate earnings.
7. Calculate deductions.
8. Calculate statutory contributions.
9. Calculate income-tax withholding.
10. Calculate overtime and incentives.
11. Calculate net salary.
12. Run validation.
13. Generate preview.
14. Submit for approval.
15. Approve payroll.
16. Lock payroll.
17. Generate payslips.
18. Generate payment files.
19. Reconcile payment.
20. Publish employee payslips.

Indian statutory configuration:

- EPF.
- EPS.
- ESI.
- Professional Tax.
- Labour Welfare Fund.
- TDS.
- Gratuity.
- Bonus.
- Minimum wages.
- Overtime.
- Leave encashment.
- Full and final settlement.

All statutory calculations must be effective-dated, version-controlled and configurable.

Do not hardcode tax slabs, wage thresholds, contribution rates, exemptions or state-specific rules.

Payroll requirements:

- Salary structures.
- Employee salary assignment.
- Payroll calendars.
- Payroll periods.
- Payroll runs.
- Payroll line items.
- Maker-checker approvals.
- Payroll locking.
- Adjustments.
- Reversals.
- Bank files.
- Payment reconciliation.
- Payslip PDF.
- Form 16 records.
- Tax declarations.
- Investment proofs.
- Tax projections.
- Payroll registers.
- Variance reports.

Use decimal-safe financial arithmetic and store currency explicitly.

All payroll calculations must be traceable to their input records and rule versions.

# MODULE 11 — EXPENSE AND REIMBURSEMENT

Features:

- Expense categories.
- Travel.
- Accommodation.
- Food.
- Fuel.
- Internet.
- Mobile.
- Medical.
- Other expenses.
- Receipt upload.
- Invoice details.
- GST information.
- Expense claims.
- Policy validation.
- Approval.
- Rejection.
- Finance processing.
- Payment tracking.
- Reimbursement history.
- Expense analytics.

# MODULE 12 — PERFORMANCE MANAGEMENT

Features:

- Annual appraisal.
- Half-yearly appraisal.
- Quarterly reviews.
- Monthly check-ins.
- KPI management.
- OKRs.
- Goal creation.
- Goal assignment.
- Goal progress.
- Self-assessment.
- Manager review.
- Peer feedback.
- 360-degree feedback.
- Competency assessments.
- Rating scales.
- Performance improvement plans.
- Promotion recommendations.
- Salary revision recommendations.
- Calibration.

Historical appraisals must be immutable after finalisation except through a controlled correction process.

# MODULE 13 — LEARNING AND DEVELOPMENT

Features:

- Learning catalogue.
- Course creation.
- Training registration.
- Internal training.
- External training links.
- Assessments.
- Attendance.
- Course completion.
- Certificates.
- Skills matrix.
- Mandatory training.
- Learning paths.
- Training expiry reminders.
- Training effectiveness reports.

# MODULE 14 — EMPLOYEE ENGAGEMENT

Features:

- Company announcements.
- News feed.
- Birthday notifications.
- Work anniversaries.
- Employee recognition.
- Surveys.
- Pulse surveys.
- Polls.
- Feedback.
- Suggestion box.
- Company events.
- Team celebrations.

Control audience visibility by organisation, branch, department and role.

# MODULE 15 — HR HELPDESK

Ticket categories:

- Payroll.
- Attendance.
- Leave.
- Employee profile.
- IT support.
- Asset support.
- Reimbursement.
- HR query.
- Documents.
- Workplace issues.
- Other.

Features:

- Unique ticket ID.
- Ticket description.
- Attachments.
- Priority.
- SLA.
- Assignment.
- Internal comments.
- Public comments.
- Escalation.
- Reassignment.
- Resolution.
- Reopening.
- Satisfaction rating.
- Complete ticket history.

# MODULE 16 — DOCUMENT MANAGEMENT

Features:

- Employee documents.
- Offer letters.
- Appointment letters.
- Employment contracts.
- NDAs.
- Policy documents.
- Payslips.
- Tax documents.
- Salary certificates.
- Experience letters.
- Relieving letters.
- Document verification.
- Expiry reminders.
- Version control.
- Access logs.
- Download history.
- Digital signatures.

Use private object storage.

Files must never be publicly accessible through predictable URLs.

# MODULE 17 — ASSET AND IT MANAGEMENT

Features:

- Laptop allocation.
- Desktop allocation.
- Mobile allocation.
- ID cards.
- SIM cards.
- Access cards.
- Software licences.
- Asset inventory.
- Serial numbers.
- Purchase dates.
- Warranty.
- Asset condition.
- Employee assignment.
- Asset transfer.
- Maintenance.
- Return confirmation.
- Damage reports.
- Recovery workflow.

# MODULE 18 — TRAVEL MANAGEMENT

Features:

- Travel request.
- Purpose.
- Destination.
- Travel dates.
- Budget.
- Manager approval.
- Finance approval.
- Booking details.
- Travel advance.
- Expenses.
- Receipts.
- Settlement.
- Payment status.

# MODULE 19 — EMPLOYEE RELATIONS AND GRIEVANCES

Features:

- Grievance submission.
- Confidential complaints.
- Disciplinary records.
- Show-cause notices.
- Investigation.
- Case assignment.
- Restricted case notes.
- Hearing records.
- Resolution.
- Escalation.
- Closure.

Implement special access controls for sensitive workplace and POSH-related records.

# MODULE 20 — EXIT MANAGEMENT

Exit lifecycle:

RESIGNATION_SUBMITTED
→ MANAGER_REVIEW
→ HR_REVIEW
→ RESIGNATION_ACCEPTED
→ NOTICE_PERIOD
→ KNOWLEDGE_TRANSFER
→ DEPARTMENT_CLEARANCE
→ IT_CLEARANCE
→ ASSET_RECOVERY
→ FINANCE_CLEARANCE
→ ATTENDANCE_FINALISATION
→ FULL_FINAL_SETTLEMENT
→ PAYMENT_APPROVAL
→ RELIEVING_DOCUMENTS
→ ACCOUNT_DEACTIVATION
→ ALUMNI.

Features:

- Resignation application.
- Resignation reason.
- Proposed last working day.
- Notice-period calculation.
- Early release.
- Notice buyout.
- Resignation withdrawal.
- Manager discussion.
- HR discussion.
- Approval or rejection.
- Notice-period tracking.
- Knowledge transfer.
- Handover tasks.
- Asset clearance.
- IT access revocation.
- Finance clearance.
- Department clearance.
- Attendance finalisation.
- Leave encashment.
- F&F calculation.
- Final settlement approval.
- Payment confirmation.
- Relieving letter.
- Experience letter.
- Final payslip.
- Alumni management.
- Rehire eligibility.

Full and final settlement must account for applicable salary, deductions, notice recovery, leave encashment, gratuity, incentives, approved reimbursements and other legally applicable components.

Never deactivate an account before required business approvals and document retention procedures have been completed.

# MODULE 21 — STATUTORY COMPLIANCE

Develop a compliance management centre.

Track:

- EPFO.
- ESIC.
- Professional Tax.
- TDS.
- Labour Welfare Fund.
- Minimum wage requirements.
- Shops and Establishments.
- Working hours.
- Leave requirements.
- Gratuity.
- Bonus.
- Maternity benefits.
- POSH.
- Contract labour obligations where applicable.
- Statutory employment documents.

Features:

- Compliance calendar.
- Due dates.
- Responsible person.
- Supporting evidence.
- Reminder.
- Escalation.
- Filing status.
- Historical records.
- Audit reports.
- Configurable rules by state and establishment.

Maintain legal-rule effective dates and compliance references.

Do not represent manual record preparation as actual government filing.

# MODULE 22 — ANALYTICS AND REPORTING

Provide dashboards for:

HR:
- Total headcount.
- Active employees.
- New joiners.
- Exits.
- Attrition.
- Department distribution.
- Branch distribution.
- Probation.
- Contract expiry.

Recruitment:
- Open positions.
- Applications.
- Shortlisted candidates.
- Interviews.
- Offers.
- Hiring conversion.
- Time to hire.
- Source performance.

Attendance:
- Present.
- Absent.
- Late arrivals.
- Overtime.
- Missing punches.
- Department attendance.

Payroll:
- Payroll cost.
- Gross salary.
- Net salary.
- Employer contributions.
- Deductions.
- Payment status.
- Payroll variance.

Exit:
- Resignations.
- Pending exits.
- Notice periods.
- Clearance.
- F&F pending.
- Attrition trends.

Reports must include:

- Filters.
- Sorting.
- Pagination.
- Drill-down.
- CSV export.
- Excel export.
- PDF export.
- Print.
- Saved reports.
- Permission-aware results.

# MODULE 23 — WORKFLOW AUTOMATION ENGINE

Develop a reusable workflow engine.

Each workflow must support:

- Trigger.
- Conditions.
- Actions.
- Approval stages.
- Assignee.
- Due dates.
- Escalation.
- Notifications.
- Retries.
- Execution history.
- Failure logs.
- Cancellation.
- Versioning.

Examples:

Candidate accepts offer → onboarding starts.

Employee joins → employee account is activated.

Probation due → HR and manager receive alerts.

Leave approved → balance and calendar are updated.

Payroll approved → payslips are generated.

Contract expiry approaching → HR receives notifications.

Resignation approved → exit workflow starts.

Asset not returned → clearance exception is created.

Workflows must be idempotent and safe against duplicate execution.

# MODULE 24 — NOTIFICATION ENGINE

Channels:

- In-app.
- Email.
- SMS.
- WhatsApp Business API.
- Push notifications.

Features:

- Notification templates.
- Dynamic variables.
- Scheduling.
- Delivery status.
- Read status.
- Retry mechanism.
- User preferences.
- Failure logs.
- Escalation.
- Notification history.

Use approved communication providers and applicable consent requirements.

# MODULE 25 — AI HR ASSISTANT

Build an AI-powered assistant with role-aware data access.

Capabilities:

- HR policy Q&A.
- Employee information queries.
- Job description drafting.
- Resume extraction.
- Interview question generation.
- Feedback summarisation.
- HR ticket classification.
- Report explanations.
- Workforce trend analysis.
- Payroll anomaly detection.
- Onboarding assistance.
- Training recommendations.
- HR email drafting.
- Compliance reminders.

Example queries:

"Show employees currently on probation."

"Which departments have the highest attrition?"

"Show pending leave approvals."

"Which vacancies have been open for more than 30 days?"

"Show employees with contracts expiring next month."

"Which employees have incomplete onboarding?"

AI must not autonomously:

- Approve payroll.
- Reject candidates.
- Terminate employees.
- Modify salaries.
- Approve leave.
- Access unauthorised records.

All actions that change business data require explicit user authorisation and backend permission validation.

# MODULE 26 — SAAS PLATFORM MANAGEMENT

Design the platform for future commercialisation.

Features:

- Tenant registration.
- Organisation onboarding.
- Subscription plans.
- Free trials.
- User limits.
- Employee limits.
- Module-based plans.
- Feature flags.
- Billing.
- Subscription renewals.
- Invoices.
- Payment history.
- Usage analytics.
- Tenant suspension.
- Tenant export.
- Tenant deletion.
- White-label branding.
- Custom domains.
- Tenant-specific configuration.

Build tenant isolation from the beginning.

---

# 5. DATABASE DESIGN

Use PostgreSQL with Prisma ORM.

Design normalised, relational database models with appropriate constraints and indexes.

## 5.1 Core tables

Identity and security:

- users
- user_profiles
- user_sessions
- refresh_tokens
- roles
- permissions
- role_permissions
- user_roles
- mfa_methods
- login_attempts
- password_reset_tokens
- invitations

Organisation:

- tenants
- organisations
- legal_entities
- branches
- locations
- departments
- designations
- job_grades
- cost_centres
- reporting_relationships
- holiday_calendars
- organisation_settings

Recruitment:

- manpower_requisitions
- requisition_approvals
- jobs
- job_locations
- job_skills
- candidates
- candidate_education
- candidate_experience
- candidate_skills
- candidate_documents
- applications
- application_status_history
- interviews
- interview_panels
- interview_feedback
- offers
- offer_approvals
- candidate_sources

Onboarding:

- onboarding_cases
- onboarding_templates
- onboarding_tasks
- onboarding_documents
- document_verifications
- background_checks
- onboarding_acknowledgements

Employees:

- employees
- employee_addresses
- employee_contacts
- employee_employment_history
- employee_salary_history
- employee_department_history
- employee_manager_history
- employee_skills
- employee_education
- employee_certifications
- employee_bank_accounts
- employee_statutory_details
- employee_status_history

Attendance:

- attendance_events
- attendance_records
- attendance_corrections
- attendance_approvals
- attendance_imports
- attendance_policies

Leave:

- leave_types
- leave_policies
- leave_balances
- leave_transactions
- leave_applications
- leave_approvals
- leave_accruals

Shifts:

- shifts
- shift_assignments
- rosters
- shift_swap_requests

Payroll:

- salary_structures
- salary_components
- employee_compensation
- payroll_periods
- payroll_runs
- payroll_run_employees
- payroll_line_items
- payroll_approvals
- statutory_rule_versions
- tax_declarations
- investment_proofs
- payslips
- payment_batches
- payment_transactions
- payroll_adjustments

Other modules:

- expenses
- expense_items
- expense_approvals
- performance_cycles
- performance_goals
- performance_reviews
- feedback
- training_courses
- training_enrolments
- certificates
- assets
- asset_assignments
- asset_returns
- travel_requests
- travel_expenses
- helpdesk_tickets
- ticket_comments
- grievance_cases
- exit_cases
- exit_clearances
- knowledge_transfer_tasks
- fnf_settlements
- fnf_line_items
- employee_documents

Platform services:

- notifications
- notification_templates
- workflow_definitions
- workflow_versions
- workflow_executions
- workflow_tasks
- workflow_execution_logs
- audit_logs
- integrations
- integration_logs
- webhooks
- files
- reports
- feature_flags
- subscriptions
- invoices
- usage_records

## 5.2 Database Rules

Every tenant-owned business table must contain tenant_id.

Where applicable, enforce composite relationships and tenant ownership at the database level.

Use:

- UUID primary keys.
- Foreign keys.
- Unique constraints.
- Composite indexes.
- Transactions.
- Soft deletion where appropriate.
- Effective-dated historical records.
- Created timestamps.
- Updated timestamps.
- Created-by references.
- Audit records.

Sensitive fields must use appropriate encryption or tokenisation.

Do not store passwords in plain text.

Do not store uploaded documents as public database URLs.

Use database migrations for every schema change.

Never modify the production database manually without a documented migration.

## 5.3 Critical Data Relationships

- One tenant can have multiple organisations or legal entities.
- One organisation can have multiple branches.
- One organisation has multiple departments.
- One department has multiple employees.
- One candidate can have multiple applications.
- One job can have multiple applications.
- One application can have multiple interview rounds.
- One application can have controlled offer records.
- One candidate can become one employee without duplicate identity creation.
- One employee can have multiple historical employment records.
- One employee can have multiple salary revisions.
- One employee can have multiple attendance records.
- One employee can have multiple leave applications.
- One payroll run contains multiple employee payroll records.
- One exit case contains multiple clearance records.
- One exit case can have one or more settlement revisions, subject to controlled approvals.

---

# 6. API ARCHITECTURE

Build REST APIs using NestJS.

Base path:

/api/v1

## 6.1 API Groups

Authentication:

/auth/login
/auth/logout
/auth/refresh
/auth/register
/auth/forgot-password
/auth/reset-password
/auth/verify-email
/auth/mfa
/auth/sessions

Organisation:

/organisations
/organisations/:id
/branches
/departments
/designations
/locations

Recruitment:

/requisitions
/jobs
/jobs/:id/publish
/candidates
/applications
/applications/:id/status
/interviews
/offers

Onboarding:

/onboarding
/onboarding/:id/tasks
/onboarding/:id/documents
/onboarding/:id/complete

Employees:

/employees
/employees/:id
/employees/:id/history
/employees/:id/transfer
/employees/:id/promotion
/employees/:id/salary

Attendance:

/attendance
/attendance/check-in
/attendance/check-out
/attendance/regularisation
/attendance/approvals

Leave:

/leave/types
/leave/balances
/leave/applications
/leave/applications/:id/approve
/leave/applications/:id/reject

Payroll:

/payroll/periods
/payroll/runs
/payroll/runs/:id/calculate
/payroll/runs/:id/preview
/payroll/runs/:id/approve
/payroll/runs/:id/lock
/payroll/payslips

Performance:

/performance/cycles
/performance/goals
/performance/reviews

Expenses:

/expenses
/expenses/:id/submit
/expenses/:id/approve

Assets:

/assets
/assets/assignments
/assets/returns

Exit:

/exit-cases
/exit-cases/:id/approve
/exit-cases/:id/clearance
/exit-cases/:id/fnf
/exit-cases/:id/complete

Reports:

/reports/hr
/reports/recruitment
/reports/attendance
/reports/payroll
/reports/exit

Notifications:

/notifications
/notifications/preferences

## 6.2 API Requirements

- DTO validation.
- Zod or equivalent schema validation where appropriate.
- Consistent response structure.
- Pagination.
- Sorting.
- Filtering.
- Search.
- Rate limiting.
- Authentication.
- Permission guards.
- Tenant guards.
- Audit interceptors.
- Error handling.
- API versioning.
- Swagger documentation.
- Request IDs.
- Idempotency keys for critical operations.

Never trust tenant_id, user_id, employee_id or role information supplied by the browser without validating it against the authenticated session and server-side permissions.

---

# 7. AUTHENTICATION AND SECURITY

Implement enterprise-grade authentication.

Features:

- Email and password login.
- Invitation-based registration.
- Password reset.
- Email verification.
- Multi-factor authentication.
- TOTP authenticator support.
- Session management.
- Refresh-token rotation.
- Device/session tracking.
- Account lockout.
- Login rate limiting.
- Suspicious login detection.
- Optional SSO architecture for future integration.

Security standards:

- Argon2id password hashing.
- Secure, HttpOnly, SameSite cookies.
- CSRF protection where applicable.
- TLS everywhere.
- Input validation.
- Output encoding.
- SQL injection prevention.
- XSS protection.
- CORS allowlisting.
- Secure HTTP headers.
- Content Security Policy.
- File upload validation.
- Malware scanning integration.
- API rate limiting.
- Access token expiry.
- Refresh token rotation.
- Secret management.
- Database access restrictions.
- Encryption at rest.
- Encryption in transit.

Implement:

- Tenant isolation.
- Row-level access policies where appropriate.
- Sensitive-field masking.
- Payroll access controls.
- Document access controls.
- Audit logging.
- Admin activity tracking.
- Data export restrictions.
- Data retention policies.
- Account deactivation.
- Secure deletion procedures.

Every privileged action must be auditable.

Audit records should include:

- User.
- Tenant.
- Action.
- Entity.
- Entity ID.
- Timestamp.
- Request ID.
- IP address where appropriate.
- Before and after values, with sensitive values redacted.
- Reason for privileged changes.

Never place passwords, authentication tokens, bank details, full identity numbers or confidential document contents in application logs.

---

# 8. STORAGE AND DOCUMENT INFRASTRUCTURE

Use private object storage for:

- Resumes.
- Employee documents.
- Offer letters.
- Contracts.
- Payslips.
- Expense receipts.
- Training certificates.
- Grievance attachments.
- Exit documents.

Recommended architecture:

Storage abstraction layer supporting:

- S3-compatible object storage.
- Hostinger-compatible storage where available.
- Other cloud object-storage providers.

Requirements:

- Private buckets.
- Short-lived signed download URLs.
- File size restrictions.
- MIME validation.
- Extension validation.
- Malware scanning.
- File metadata.
- Access logging.
- Versioning where required.
- Retention policies.
- Secure deletion.
- Backup procedures.

Do not rely on public uploads folders on the web server for confidential HR documents.

---

# 9. NOTIFICATION AND BACKGROUND JOB ARCHITECTURE

Use Redis and BullMQ.

Queue categories:

- Email.
- SMS.
- WhatsApp.
- Payroll processing.
- PDF generation.
- Resume parsing.
- Report generation.
- Workflow execution.
- Reminders.
- File processing.
- Scheduled notifications.

Requirements:

- Retry policies.
- Exponential backoff.
- Dead-letter handling.
- Job idempotency.
- Execution logs.
- Queue monitoring.
- Job cancellation where safe.
- Failed job recovery.

Do not run lengthy payroll calculations, report generation, bulk imports or document processing directly inside HTTP requests.

Use background workers.

---

# 10. FRONTEND AND DESIGN SYSTEM

## 10.1 Design Philosophy

Build an ultra-premium enterprise SaaS experience inspired by modern productivity and business software.

References for design quality:

- Linear.
- Stripe.
- Rippling.
- Deel.
- Ramp.
- Notion.
- Modern enterprise dashboards.

Do not copy their interfaces.

Create an original visual identity for NEXORA HR.

Design characteristics:

- Premium typography.
- Clean layouts.
- Elegant spacing.
- Subtle borders.
- Consistent shadows.
- High-quality icons.
- Refined cards.
- Clean data tables.
- Attractive charts.
- Modern forms.
- Smooth animations.
- Clear visual hierarchy.
- Consistent colour system.
- Professional empty states.

## 10.2 Application Layout

Desktop:

- Collapsible sidebar.
- Top navigation.
- Global search.
- Notifications.
- Profile menu.
- Breadcrumbs.
- Dashboard content.
- Contextual actions.

Mobile:

- Responsive navigation.
- Mobile sidebar or drawer.
- Bottom navigation where useful.
- Touch-friendly controls.
- Responsive forms.
- Responsive tables.
- Mobile-friendly cards.
- Mobile-friendly calendars.

## 10.3 Design Tokens

Create central design tokens for:

- Colours.
- Typography.
- Spacing.
- Border radius.
- Shadows.
- Z-index.
- Transitions.
- Breakpoints.
- Component sizes.

Support light and dark themes.

Provide configurable company branding.

## 10.4 Required Shared Components

- Button.
- Input.
- Select.
- Date picker.
- Time picker.
- Modal.
- Drawer.
- Tooltip.
- Dropdown.
- Data table.
- Pagination.
- Search bar.
- Filter panel.
- Calendar.
- Status badge.
- Avatar.
- File uploader.
- Rich text editor.
- Chart.
- Stat card.
- Timeline.
- Kanban board.
- Approval panel.
- Activity log.
- Confirmation dialog.
- Toast notifications.
- Skeleton loader.
- Empty state.
- Error state.

Use reusable components instead of implementing the same patterns separately across modules.

---

# 11. RESPONSIVE DESIGN REQUIREMENTS

The application must be thoroughly tested on:

- 320px.
- 360px.
- 375px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1280px.
- 1440px.
- 1920px.

Requirements:

- No horizontal overflow.
- No clipped navigation.
- No overlapping dialogs.
- Responsive charts.
- Responsive tables.
- Accessible mobile controls.
- Responsive calendars.
- Responsive dropdowns.
- Correct modal sizing.
- Proper touch targets.
- Keyboard navigation.
- Readable text.
- Appropriate mobile page density.

Do not merely scale the desktop design down.

Build mobile-specific experiences where necessary.

---

# 12. SEARCH AND GLOBAL NAVIGATION

Build global search across authorised records.

Searchable entities:

- Employees.
- Candidates.
- Jobs.
- Applications.
- Departments.
- Branches.
- Documents.
- Tickets.
- Assets.
- Requisitions.

Requirements:

- Permission-aware search.
- Tenant-aware search.
- Search suggestions.
- Recent searches.
- Filters.
- Result categories.
- Keyboard navigation.
- No exposure of unauthorised records.

Add command palette support using Ctrl+K or Cmd+K.

---

# 13. AI AND INTELLIGENCE ARCHITECTURE

Use an AI provider abstraction layer so providers can be changed without rewriting the application.

Possible capabilities:

- LLM-based HR assistant.
- Resume extraction.
- Document extraction.
- Natural-language reporting.
- Text generation.
- Policy retrieval.

Use retrieval-augmented generation (RAG) for authorised company policies and knowledge documents.

AI architecture:

User Request
→ Authentication
→ Permission Validation
→ Relevant Data Retrieval
→ Data Minimisation
→ AI Provider
→ Response Validation
→ User Confirmation Where Needed
→ Audit Logging.

AI must never bypass application permissions.

Do not expose raw database access to an LLM.

Do not use employee or candidate data for model training without an explicitly approved legal basis and suitable safeguards.

Provide an option to disable AI features at organisation level.

---

# 14. PERFORMANCE AND SCALABILITY

Performance targets:

- Core page rendering should be fast and stable.
- Aim for Core Web Vitals in the good range.
- Optimise Largest Contentful Paint.
- Minimise Interaction to Next Paint.
- Avoid Cumulative Layout Shift.
- Lazy-load heavy modules.
- Optimise images.
- Use server-side rendering where useful.
- Cache safe, non-sensitive data.
- Paginate large records.
- Avoid N+1 database queries.
- Index common search and filtering fields.
- Use background jobs.
- Optimise dashboard aggregation.
- Use database connection pooling.

Initial engineering targets:

- Normal API read requests: p95 under 500ms under the agreed test workload.
- Normal API write requests: p95 under 800ms under the agreed test workload.
- Dashboard initial data: target under 2 seconds under the agreed test workload.
- Support at least 1,000 employee records in initial tenant performance testing.
- Design for horizontal application scaling.
- Define realistic concurrent-user benchmarks before production launch.

These are targets to measure, not performance claims.

---

# 15. HOSTINGER DEPLOYMENT ARCHITECTURE

The production application must be deployable on Hostinger.

Important: Select a Hostinger VPS or another Hostinger environment that supports the required Node.js, Docker, PostgreSQL, Redis and background worker processes.

Do not assume ordinary shared hosting supports the complete backend architecture.

Recommended infrastructure:

Hostinger VPS
│
├── Nginx
│   ├── app.example.com
│   │   └── Next.js frontend
│   │
│   └── api.example.com
│       └── NestJS backend
│
├── PostgreSQL
│
├── Redis
│
├── BullMQ Worker
│
└── Monitoring and Logging

Recommended deployment:

- Docker.
- Docker Compose.
- Nginx.
- Let's Encrypt SSL.
- PostgreSQL.
- Redis.
- Node.js.
- Automated backup scripts.
- GitHub Actions.

Production services:

1. web.
2. api.
3. worker.
4. scheduler.
5. postgres.
6. redis.
7. nginx.

Keep internal databases and Redis inaccessible from the public internet.

Use separate staging and production environments.

## 15.1 Domain Structure

Suggested:

www.example.com — Public website.

app.example.com — Employer, HR, manager and employee portal.

api.example.com — Backend API.

careers.example.com — Public careers portal, if deployed separately.

admin.example.com — Platform administration, if needed.

The application should also support tenant-specific custom domains in a future SaaS release.

## 15.2 Environment Variables

Create .env.example.

Include:

NODE_ENV=
PORT=
DATABASE_URL=
DIRECT_DATABASE_URL=
REDIS_URL=
JWT_SECRET=
COOKIE_SECRET=
ENCRYPTION_KEY=
APP_URL=
API_URL=
CORS_ORIGINS=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=
EMAIL_FROM=
STORAGE_PROVIDER=
STORAGE_BUCKET=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
AI_PROVIDER=
AI_API_KEY=
PAYMENT_PROVIDER=
PAYMENT_SECRET=
SENTRY_DSN=

Use strong production secrets.

Never commit actual credentials to GitHub.

## 15.3 Deployment Procedure

1. Provision Hostinger VPS.
2. Configure operating system and firewall.
3. Install Docker and Docker Compose.
4. Configure domain DNS.
5. Configure Nginx.
6. Configure SSL.
7. Clone the private GitHub repository.
8. Configure production environment variables.
9. Start PostgreSQL.
10. Start Redis.
11. Run database migrations.
12. Build frontend.
13. Build backend.
14. Start API.
15. Start worker.
16. Start scheduler.
17. Start frontend.
18. Configure reverse proxy.
19. Verify health endpoints.
20. Run smoke tests.
21. Verify authentication.
22. Verify database persistence.
23. Verify email delivery.
24. Verify document storage.
25. Verify background jobs.
26. Verify tenant isolation.
27. Verify backup and recovery.

Implement deployment scripts and document every command.

---

# 16. GITHUB AND CI/CD

Create a private GitHub repository.

Suggested branch strategy:

main → Production.

develop → Integration.

feature/* → New features.

fix/* → Bug fixes.

hotfix/* → Production fixes.

## 16.1 CI Pipeline

On every pull request:

- Install dependencies.
- Check formatting.
- Run ESLint.
- Run TypeScript checks.
- Run unit tests.
- Run integration tests.
- Build frontend.
- Build backend.
- Run security dependency checks.

On approved merge to main:

- Build production Docker images.
- Run deployment checks.
- Deploy to staging first where configured.
- Require production approval.
- Deploy to Hostinger.
- Run database migration.
- Run health checks.
- Verify services.
- Preserve rollback capability.

Never automatically run destructive database operations during deployment.

## 16.2 Repository Standards

- Meaningful commits.
- Clear pull requests.
- Protected production branch.
- Required checks.
- Code review.
- No committed secrets.
- No unnecessary generated files.
- Documented architecture.
- Changelog.
- Version tags.

---

# 17. TESTING STRATEGY

Testing is mandatory.

## 17.1 Unit Testing

Use Jest or Vitest as appropriate.

Test:

- Salary calculations.
- Leave balances.
- Attendance calculations.
- Shift calculations.
- Notice-period calculations.
- Payroll rules.
- Statutory calculations.
- Approval conditions.
- Permission rules.
- Workflow transitions.

## 17.2 Integration Testing

Test:

- API and database.
- Authentication.
- Tenant isolation.
- Candidate conversion.
- Onboarding.
- Attendance and payroll integration.
- Leave and payroll integration.
- Payroll approval.
- Expense approval.
- Exit clearance.
- Document storage.
- Notifications.
- Workflow retries.

## 17.3 End-to-End Testing

Use Playwright.

Critical journeys:

1. Organisation registration.
2. Company configuration.
3. HR invitation.
4. Job creation.
5. Job publication.
6. Candidate application.
7. Resume upload.
8. Candidate screening.
9. Interview scheduling.
10. Interview feedback.
11. Offer approval.
12. Offer acceptance.
13. Onboarding.
14. Employee account activation.
15. Employee attendance.
16. Leave application.
17. Manager approval.
18. Payroll processing.
19. Payslip publication.
20. Expense reimbursement.
21. Performance appraisal.
22. Resignation.
23. Exit clearance.
24. Full and final settlement.
25. Employee deactivation.

## 17.4 Security Testing

Test:

- Unauthorised access.
- Cross-tenant access.
- Role escalation.
- IDOR vulnerabilities.
- Session expiration.
- Refresh-token reuse.
- CSRF.
- XSS.
- SQL injection.
- Malicious uploads.
- File access restrictions.
- Rate limiting.
- Sensitive-data leakage.
- Audit-log integrity.

## 17.5 Responsive Testing

Test all critical journeys on desktop, tablet and mobile.

A module is not complete merely because its desktop view works.

---

# 18. BACKUP, RECOVERY AND MONITORING

Implement:

- Automated database backups.
- Encrypted backup storage.
- Backup retention.
- Backup verification.
- Recovery documentation.
- Point-in-time recovery where supported.
- Application error monitoring.
- API health checks.
- Database monitoring.
- Redis monitoring.
- Queue monitoring.
- Disk usage alerts.
- CPU and memory monitoring.
- SSL expiry monitoring.
- Failed login alerts.
- Critical workflow failure alerts.

Define measurable Recovery Point Objective (RPO) and Recovery Time Objective (RTO) before production launch.

Perform scheduled restoration tests.

A backup that has never been successfully restored must not be treated as a verified recovery mechanism.

---

# 19. INDIA-FIRST COMPLIANCE AND PRIVACY

The product must be designed for applicable Indian employment, payroll, privacy and data protection requirements.

Build configurable compliance support for:

- Digital Personal Data Protection requirements.
- Applicable Labour Codes and implementing rules.
- EPF.
- ESI.
- Professional Tax.
- TDS.
- Gratuity.
- Bonus.
- Maternity benefits.
- POSH.
- Shops and Establishments requirements.
- Minimum wage requirements.
- Contract labour requirements where applicable.

Legal and statutory configurations must be reviewed by qualified professionals before use in production.

Do not assume every state, establishment or employee category has identical obligations.

Privacy requirements:

- Purpose limitation.
- Data minimisation.
- Consent management where applicable.
- Privacy notices.
- Data access controls.
- Data correction workflows.
- Data retention.
- Data deletion where legally permitted.
- Data export.
- Breach management.
- Vendor controls.
- Processing records.
- Secure document storage.

Maintain effective dates for legal and statutory rule changes.

---

# 20. ADMINISTRATOR CONTROL CENTRE

Build a complete settings centre.

Sections:

- Organisation profile.
- Legal entities.
- Branches.
- Departments.
- Designations.
- Users.
- Roles.
- Permissions.
- Employment policies.
- Leave policies.
- Attendance policies.
- Shift policies.
- Payroll configuration.
- Statutory configuration.
- Approval workflows.
- Notification settings.
- Email templates.
- Document templates.
- Branding.
- Integrations.
- Security.
- Audit logs.
- Data retention.
- Export settings.
- Feature flags.

Allow authorised administrators to configure the platform without requiring a developer for routine operational changes.

---

# 21. INTEGRATIONS

Design provider-independent integration adapters.

Potential integrations:

Authentication:
- Google Workspace.
- Microsoft Entra ID.
- Microsoft 365.

Communication:
- SMTP.
- Resend.
- Amazon SES.
- Twilio.
- Authorised WhatsApp Business providers.

Calendar:
- Google Calendar.
- Microsoft Outlook Calendar.

Documents:
- S3-compatible storage.
- Cloud object storage.
- E-signature providers.

Payroll and accounting:
- Tally integrations.
- Accounting software APIs.
- Bank payment file exports.

Attendance:
- Biometric systems.
- QR-based systems.
- Approved attendance device APIs.

AI:
- OpenAI-compatible API.
- Other approved LLM providers.

Payments:
- Razorpay or another suitable provider for future SaaS subscriptions.

Do not implement integrations using fabricated APIs.

Each integration must have:

- Configuration.
- Authentication.
- Permissions.
- Connection testing.
- Error handling.
- Retry logic.
- Sync logs.
- Disconnect capability.
- Documentation.

Integrations should be optional and must not prevent the core HRMS from functioning.

---

# 22. IMPLEMENTATION ROADMAP

Do not attempt to implement every module simultaneously.

Build in controlled phases with working functionality at the end of every phase.

## PHASE 0 — FOUNDATION AND ARCHITECTURE

Deliverables:

- GitHub repository.
- Monorepo.
- Next.js setup.
- NestJS setup.
- PostgreSQL.
- Prisma.
- Redis.
- Docker.
- CI pipeline.
- Environment management.
- Base design system.
- Authentication foundation.
- RBAC.
- Tenant architecture.
- Audit framework.
- Error handling.
- API documentation.

Acceptance:

- Frontend builds.
- Backend builds.
- Database migrations work.
- Authentication works.
- Tenant isolation tests pass.
- Docker environment works.

## PHASE 1 — ORGANISATION AND CORE HR

Deliverables:

- Organisation management.
- Branches.
- Departments.
- Designations.
- Employee master.
- Employee directory.
- Employee profile.
- Reporting hierarchy.
- Document management.
- HR dashboard.
- Employee portal.

Acceptance:

- HR can create employees.
- Employees can access their own profiles.
- Permissions work.
- Employee history is retained.
- Data persists after restart.

## PHASE 2 — RECRUITMENT AND ONBOARDING

Deliverables:

- Careers website.
- Job posting.
- Requisitions.
- Candidate registration.
- ATS pipeline.
- Resume uploads.
- Interviews.
- Feedback.
- Offers.
- Pre-boarding.
- Onboarding.

Acceptance:

A complete candidate must be able to move from job application to employee creation without manual database intervention or duplicate candidate records.

## PHASE 3 — ATTENDANCE AND LEAVE

Deliverables:

- Attendance.
- Check-in/check-out.
- Regularisation.
- Leave policies.
- Leave balances.
- Approval workflows.
- Shifts.
- Rosters.
- Attendance reporting.

Acceptance:

Attendance and leave calculations must be verified against defined business rules and integrated with payroll inputs.

## PHASE 4 — PAYROLL AND FINANCE

Deliverables:

- Compensation.
- Salary structures.
- Payroll processing.
- Statutory configuration.
- Payslips.
- Bank exports.
- Expenses.
- Reimbursements.
- Payroll reports.

Acceptance:

Payroll calculations must be tested against independently verified sample scenarios before production use.

## PHASE 5 — PERFORMANCE AND EMPLOYEE EXPERIENCE

Deliverables:

- Goals.
- Appraisals.
- Feedback.
- Learning.
- Engagement.
- Helpdesk.
- Announcements.
- Surveys.
- Recognition.

Acceptance:

Employees, managers and HR must see different authorised experiences and complete their assigned workflows.

## PHASE 6 — EXIT AND COMPLIANCE

Deliverables:

- Resignation.
- Notice tracking.
- Clearance.
- Knowledge transfer.
- Asset recovery.
- Full and final settlement.
- Exit documentation.
- Alumni.
- Compliance calendar.

Acceptance:

An employee must be able to complete the entire exit process with tracked approvals, clearance evidence, settlement calculations and controlled account deactivation.

## PHASE 7 — ADVANCED INTELLIGENCE

Deliverables:

- AI assistant.
- Resume extraction.
- AI reporting.
- HR knowledge base.
- Payroll anomaly detection.
- Workflow builder.
- Advanced analytics.

Acceptance:

AI must respect existing permissions and cannot independently perform sensitive employment decisions.

## PHASE 8 — SAAS AND COMMERCIALISATION

Deliverables:

- Subscription management.
- Plans.
- Usage limits.
- Billing.
- Payment integration.
- Tenant onboarding.
- White labelling.
- Custom domains.
- SaaS administration.

Acceptance:

Multiple independent tenants must operate without cross-tenant access or configuration leakage.

## PHASE 9 — PRODUCTION HARDENING AND LAUNCH

Deliverables:

- Security audit.
- Performance testing.
- Backup testing.
- Disaster recovery.
- Hostinger deployment.
- SSL.
- Monitoring.
- Logging.
- Documentation.
- User acceptance testing.
- Production release.

Acceptance:

All P0 and P1 security, data integrity and business-critical defects must be resolved before launch.

---

# 23. ACCEPTANCE CRITERIA AND DEFINITION OF DONE

A module is complete only when all of the following conditions are satisfied:

1. Database models are implemented.
2. Database migrations are tested.
3. Backend APIs are implemented.
4. Validation is implemented.
5. Permission checks are implemented.
6. Tenant isolation is implemented.
7. Frontend screens are implemented.
8. Create operations work.
9. Read operations work.
10. Update operations work.
11. Delete or archival operations work where appropriate.
12. Search works.
13. Filtering works.
14. Pagination works.
15. Loading states work.
16. Error states work.
17. Empty states work.
18. Notifications work where required.
19. Audit logs work.
20. Unit tests pass.
21. Integration tests pass.
22. Critical E2E tests pass.
23. Mobile responsiveness is verified.
24. Documentation is updated.

Do not mark a module complete because its screens have been designed.

Functional completion requires working end-to-end business logic.

---

# 24. DEVELOPMENT RULES FOR ANTIGRAVITY

Follow these instructions throughout the entire development process.

## 24.1 Planning Before Coding

Before implementation:

1. Analyse this complete PRD.
2. Create ARCHITECTURE.md.
3. Create DATABASE.md.
4. Create API.md.
5. Create SECURITY.md.
6. Create DEPLOYMENT.md.
7. Create MODULE-ROADMAP.md.
8. Create an implementation task list.
9. Identify dependencies between modules.
10. Identify technical risks.
11. Identify external integrations.
12. Define acceptance tests.

Do not start building random screens before establishing the architecture.

## 24.2 Implementation Method

- Work phase by phase.
- Complete the backend and frontend of each module together.
- Implement database migrations.
- Add permission checks.
- Add tests.
- Verify workflows.
- Update documentation.
- Commit changes to Git.
- Keep the application runnable after each phase.

Do not leave broken intermediate builds.

## 24.3 Code Quality

- TypeScript strict mode.
- Reusable components.
- Modular backend.
- Separation of concerns.
- No unnecessary duplication.
- No giant components.
- No giant service classes.
- Consistent naming.
- Centralised error handling.
- Centralised validation.
- Strong typing.
- No unnecessary any types.
- No hardcoded credentials.
- No hardcoded business rules.
- No insecure shortcuts.
- No ignored failing tests.

## 24.4 Database Integrity

- Use Prisma migrations.
- Use database transactions for multi-step financial operations.
- Enforce foreign keys.
- Enforce unique constraints.
- Use proper indexes.
- Preserve employee history.
- Prevent duplicate payroll processing.
- Prevent duplicate workflow execution.
- Maintain audit records.
- Protect tenant boundaries.

## 24.5 UI Quality

- Every navigation item must work.
- Every button must have a real action.
- Every form must validate.
- Every form must save to the backend.
- Every table must use actual data.
- Every chart must use actual data.
- Every dashboard must use permission-filtered data.
- Every destructive action must be confirmed.
- Every failure must have a clear error message.
- Every important action must show its resulting status.

Do not use static mock data in production dashboards.

Seed realistic demo data only in development and demonstration environments.

## 24.6 Do Not Overbuild Prematurely

Implement a modular monolith first.

Avoid unnecessary microservices, Kubernetes, Kafka and complex infrastructure before the product needs them.

Build strong architecture, clean interfaces and clear module boundaries so the system can evolve.

---

# 25. FINAL PRODUCT SUCCESS CRITERIA

NEXORA HR should ultimately become a comprehensive enterprise HR platform with the following characteristics:

- Complete employee lifecycle management.
- Fully integrated recruitment and ATS.
- Powerful onboarding.
- Central employee information system.
- Reliable attendance and leave.
- Configurable payroll.
- Performance and learning management.
- Employee self-service.
- Employer and HR portals.
- Manager portal.
- Candidate portal.
- Asset and document management.
- Employee helpdesk.
- Expense and travel management.
- Employee relations.
- Complete exit and settlement management.
- Indian statutory compliance support.
- Advanced analytics.
- Workflow automation.
- AI assistance.
- Multi-tenant SaaS architecture.
- Enterprise security.
- Responsive design.
- GitHub-based development.
- Hostinger production deployment.

The ultimate goal is to deliver one reliable platform where the complete workforce lifecycle can be managed without relying on disconnected spreadsheets, email chains and separate HR applications.

---

# 26. FINAL MASTER INSTRUCTION

Antigravity, treat this PRD as the authoritative product specification.

Your task is to design, engineer, implement, test and prepare NEXORA HR for production deployment.

Do not interpret this as a request to create a landing page, a dashboard prototype or a visual-only HRMS.

This is a full enterprise software engineering project.

Prioritise:

1. Correct architecture.
2. Secure authentication.
3. Strict tenant isolation.
4. Reliable database design.
5. Correct business logic.
6. Complete employee lifecycle workflows.
7. Accurate payroll calculations.
8. Functional recruitment.
9. Reliable approvals.
10. Complete exit management.
11. Premium user experience.
12. Responsive implementation.
13. Automated testing.
14. Production deployment.
15. Maintainability and future scalability.

Start by producing a complete technical architecture and phase-wise implementation plan.

Then implement Phase 0 and establish a working, tested foundation.

Continue through each phase in dependency order.

Do not claim a feature is implemented until its backend, database, frontend, permissions, validations and tests are functional.

When an external service requires credentials or approval, build the integration adapter, document the required configuration and clearly mark the integration as awaiting credentials. Never fabricate successful integration results.

Maintain a live DEVELOPMENT-STATUS.md documenting:

- Completed modules.
- Pending modules.
- Known bugs.
- Test results.
- Database migration status.
- Deployment status.
- Security issues.
- Outstanding integrations.
- Next implementation tasks.

At every stage, preserve working functionality and avoid regressions.

The final deliverable must be a professional, secure, ultra-premium, production-ready HRMS platform that can be maintained, extended and eventually commercialised as a SaaS product.

**Build NEXORA HR as a complete enterprise product, not a demo.**