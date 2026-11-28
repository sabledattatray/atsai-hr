# MASTER UI/UX CUSTOMIZATION PROMPT
## Transform Existing HRMS Portal into a Premium Enterprise HRMS Platform

### 1. PROJECT OBJECTIVE

I want to transform the existing HRMS application into a modern, premium, enterprise-grade Human Resource Management System.

Use the following website as the primary visual design reference:

Reference URL:
https://smarthr.dreamstechnologies.com/fsm/react/index

Reference screenshot:
The SmartHR FSM dashboard shared in this conversation.

The goal is NOT to clone the entire FSM product or its field-service business functionality.

The goal is to recreate its visual language, layout architecture, color palette, spacing, typography, cards, navigation, charts, dashboard composition and overall user experience, while building a complete HRMS application.

The final application should look like a professionally designed enterprise SaaS product comparable to modern HR platforms.

### 2. DESIGN DIRECTION

Product category:
Enterprise Human Resource Management System.

Design style:
- Premium enterprise SaaS.
- Modern minimalist dashboard.
- Clean operational interface.
- Data-driven business intelligence.
- Sophisticated dark teal navigation.
- Warm neutral backgrounds.
- Subtle lime-green accents.
- Professional typography.
- Structured information hierarchy.
- Minimal shadows and elegant borders.

The design must feel:
- Professional.
- Trustworthy.
- Premium.
- Modern.
- Efficient.
- Consistent.
- Easy to navigate.

Avoid:
- Generic Bootstrap admin dashboard appearance.
- Excessive gradients.
- Bright, saturated backgrounds.
- Oversized rounded cards.
- Excessive shadows.
- Unnecessary animations.
- Too many different accent colors.
- Inconsistent spacing.
- Crowded interfaces.
- Unnecessary decorative elements.

### 3. GLOBAL COLOR SYSTEM

Implement a centralized design token system using CSS variables.

Use the following reference-inspired palette.

PRIMARY COLORS

--color-sidebar: #103332;
--color-sidebar-hover: #194844;
--color-sidebar-active: #197D74;
--color-primary: #197D74;
--color-primary-hover: #14665F;
--color-primary-soft: #E5F1ED;

BACKGROUND COLORS

--color-background: #F3F2EA;
--color-surface: #FBFAF6;
--color-surface-secondary: #F5F5EF;
--color-hero: #203B38;
--color-white: #FFFFFF;

ACCENT COLORS

--color-accent-lime: #C7E86B;
--color-accent-amber: #D9A52C;
--color-accent-sage: #A1C8B9;
--color-accent-coral: #E58B78;

TEXT COLORS

--color-text-primary: #17333A;
--color-text-secondary: #708681;
--color-text-muted: #91A29B;
--color-text-inverse: #F8F8F1;

BORDER COLORS

--color-border: #D8E0D8;
--color-border-strong: #C5D2CA;

STATUS COLORS

--color-success: #19836F;
--color-warning: #D9A52C;
--color-danger: #D65C5C;
--color-info: #438FA6;

Use these colors consistently throughout the entire application.

Do not introduce additional primary colors without a clear functional reason.

### 4. TYPOGRAPHY SYSTEM

Use the following typography combination:

1. Manrope:
   Primary application font.

2. Bricolage Grotesque:
   Dashboard hero headings and major page titles.

3. DM Mono:
   KPI labels, small numerical indicators, timestamps and technical metadata.

Typography hierarchy:

Dashboard hero:
- 46–52px desktop.
- Font weight 650–750.
- Tight letter spacing.
- Line height around 1.1.

Page title:
- 25–30px.
- Font weight 650.

Section headings:
- 17–20px.
- Font weight 650.

Card headings:
- 15–17px.
- Font weight 600.

Body text:
- 13–14px.
- Font weight 400–500.

KPI values:
- 27–32px.
- Font weight 700.

Navigation:
- 13–14px.
- Font weight 500.

Metadata:
- 11–12px.
- DM Mono.

Use responsive typography and avoid oversized text on smaller devices.

### 5. APPLICATION LAYOUT

Create a consistent application shell with three major areas:

A. LEFT SIDEBAR
B. TOP NAVIGATION BAR
C. MAIN CONTENT AREA

DESKTOP SIDEBAR

Width:
- Expanded: 250px.
- Collapsed: 76px.

Background:
#103332

Position:
Fixed or sticky, with independent vertical scrolling.

Design:
- Full-height dark teal sidebar.
- Company/product logo at the top.
- Navigation groups.
- Minimal Lucide icons.
- Active navigation highlighted with teal.
- Small lime accent on the active menu.
- Muted teal-grey inactive labels.
- Smooth hover transitions.
- Collapsible navigation groups.
- Bottom profile/account section.

Sidebar structure:

MAIN
- Dashboard

HR MANAGEMENT
- HR Dashboard
- Employees
- Departments
- Designations
- Attendance
- Leave Management
- Shift Management
- Holidays
- Timesheets

PAYROLL
- Payroll Dashboard
- Salary Structure
- Payroll Processing
- Payslips
- Tax & Deductions
- Reimbursements
- Expenses

RECRUITMENT
- Job Openings
- Candidates
- Applications
- Interviews
- Recruitment Pipeline
- Offer Management

PERFORMANCE
- Performance Dashboard
- Goals & Objectives
- Appraisals
- Reviews
- Training & Development

ORGANIZATION
- Organization Chart
- Branches & Locations
- Company Policies
- Documents
- Assets

REPORTS & ANALYTICS
- HR Analytics
- Attendance Reports
- Payroll Reports
- Recruitment Reports
- Employee Reports

ADMINISTRATION
- User Management
- Roles & Permissions
- Audit Logs
- System Settings

Keep navigation grouped and easy to scan.

Use Lucide icons consistently. Avoid mixing multiple icon libraries.

SIDEBAR INTERACTIONS:
- Expand/collapse groups.
- Collapse entire sidebar.
- Tooltip on collapsed navigation.
- Active route indicator.
- Persist user sidebar preference.
- Mobile slide-in drawer.
- Overlay when mobile drawer is open.

### 6. TOP NAVIGATION BAR

Height:
70px.

Background:
#FBFAF6.

Border-bottom:
1px solid #D8E0D8.

Left section:
- Sidebar toggle.
- Breadcrumb.
- Current page title.
- Optional subtitle.

Right section:
- Global search.
- Keyboard shortcut indicator.
- Quick Add button.
- Notifications.
- Theme toggle.
- Help/support.
- User avatar.
- User name.
- Profile dropdown.

Search:
- Width approximately 230px on desktop.
- Rounded 7px.
- Subtle border.
- Search icon.
- Keyboard shortcut hint.
- Expandable on smaller screens.

Quick Add:
- Primary teal background.
- White text.
- Plus icon.

Notification:
- Bell icon.
- Small notification indicator.
- Dropdown panel with recent notifications.
- Mark as read functionality.

User dropdown:
- Profile.
- My Account.
- Preferences.
- Change Password.
- Sign Out.

Make the header responsive and avoid overcrowding.

### 7. DASHBOARD HERO SECTION

This is one of the most important design elements.

Recreate the reference dashboard's distinctive dark-green welcome banner.

Background:
#203B38.

Height:
Approximately 265px on desktop.

Border radius:
Subtle, around 12px, with an optional clipped corner treatment inspired by the reference.

Background decoration:
- Fine grid pattern.
- Very subtle radial glow.
- Low-opacity decorative geometry.
- Avoid distracting textures.

Left content:

Small status badges:
- HR Operations Live.
- Workforce Active.
- Current date.

Main greeting:

"Good morning,
Welcome back."

Highlight the second line using:
#C7E86B.

Below greeting:
"Your workforce overview is ready. Here is what is happening across your organization today."

Right content:

HR Intelligence panel:
- Workforce health.
- Attendance compliance.
- Pending HR approvals.
- Employee activity indicator.

Action buttons:
- Export Report.
- Add Employee.

Do not copy field-service messaging such as Network Pulse or Service Dispatch.

Use HR-specific content.

### 8. KPI CARDS

Create a horizontal KPI section immediately below the hero banner.

Desktop:
5 cards in one row.

Tablet:
2 or 3 cards per row depending on available width.

Mobile:
1 or 2 cards per row.

Card design:
- Background: #FBFAF6.
- Border: 1px solid #D8E0D8.
- Border radius: 10px.
- Padding: 18px.
- Minimal shadow.
- Consistent card height.

Each KPI card should contain:

1. Small uppercase or monospace label.
2. Main numerical value.
3. Comparison percentage.
4. Contextual description.
5. Thin progress indicator.
6. Optional small icon.

HRMS KPI CARDS:

CARD 1: TOTAL EMPLOYEES
Value: 248
Description: Active workforce.
Comparison: +4.2%.

CARD 2: PRESENT TODAY
Value: 231
Description: 92.6% attendance.
Comparison: +1.8%.

CARD 3: ON LEAVE
Value: 12
Description: Employees on approved leave.
Comparison: -2.1%.

CARD 4: OPEN POSITIONS
Value: 18
Description: Active recruitment requirements.
Comparison: +3.5%.

CARD 5: PAYROLL STATUS
Value: 94%
Description: Payroll processing completion.
Comparison: +6.2%.

These are sample display values only. When connected to the backend, use actual database values.

Every KPI should be clickable when a relevant detail page exists.

### 9. MAIN ANALYTICS DASHBOARD

Create a professional two-column dashboard layout.

Desktop:
- Left: approximately 60%.
- Right: approximately 40%.

Use consistent card spacing and alignment.

LEFT CARD: WORKFORCE ANALYTICS

Title:
Workforce Overview

Subtitle:
Employee trends and organizational growth.

Chart:
Line chart or area chart.

Metrics:
- Total employees.
- New joiners.
- Exits.
- Net workforce growth.

Period selector:
- 7 Days.
- 30 Days.
- 3 Months.
- 12 Months.

Use:
- Primary teal for workforce.
- Amber for new joiners.
- Sage for exits.

RIGHT CARD: EMPLOYEE DISTRIBUTION

Title:
Workforce Distribution

Use a professional donut chart.

Center:
Total employee count.

Categories:
- Office.
- Remote.
- Hybrid.
- Field.

Show:
- Category label.
- Employee count.
- Percentage.
- Progress indicator.

Additional chart:
Department-wise employee distribution.

### 10. SECONDARY DASHBOARD SECTIONS

Below the main analytics area, add the following sections.

A. ATTENDANCE OVERVIEW

Show:
- Present.
- Absent.
- Late arrivals.
- Work from home.
- On leave.

Use compact summary cards and a weekly attendance chart.

B. LEAVE MANAGEMENT

Show:
- Pending leave requests.
- Approved leaves.
- Rejected requests.
- Upcoming holidays.

Include a compact leave approval table.

C. RECRUITMENT OVERVIEW

Show:
- Open positions.
- Total applications.
- Interviews scheduled.
- Offers released.
- Candidates hired.

Include a recruitment pipeline visualization.

D. PAYROLL OVERVIEW

Show:
- Monthly payroll total.
- Processed payroll.
- Pending payroll.
- Tax deductions.
- Reimbursements.

Use a monthly trend chart.

E. RECENT ACTIVITIES

Display:
- Employee onboarding.
- Leave approvals.
- Attendance updates.
- Payroll completion.
- Recruitment activities.

Use a clean activity timeline.

F. UPCOMING EVENTS

Display:
- Employee birthdays.
- Work anniversaries.
- Interviews.
- Training sessions.
- Company holidays.

### 11. CARD DESIGN SYSTEM

All cards must follow a common design language.

Standard card:

Background: #FBFAF6.
Border: 1px solid #D8E0D8.
Border radius: 12px.
Padding: 18–22px.
Shadow: none or extremely subtle.
Transition: 180ms ease.

Hover:
- Slight border color change.
- Very subtle elevation.
- No scaling or dramatic animation.

Card header:
- Title on left.
- Optional action/menu on right.
- Subtitle below title when needed.

Card content:
- Consistent spacing.
- Clear typography.
- Aligned values.
- Appropriate empty states.

Avoid making every card a different visual style.

### 12. DATA TABLE DESIGN

Create a reusable enterprise data table component.

Use it across:
- Employees.
- Attendance.
- Leave requests.
- Payroll.
- Candidates.
- Interviews.
- Departments.

Table design:
- Warm off-white background.
- Subtle bottom borders.
- Compact row heights.
- Sticky header where appropriate.
- Clean typography.
- Consistent column alignment.

Features:
- Search.
- Sorting.
- Pagination.
- Page size selection.
- Filters.
- Date range selection.
- Column visibility.
- Row selection.
- Bulk actions.
- Export CSV/Excel.
- Responsive horizontal scrolling.

Employee table columns:

Employee ID
Employee Name
Department
Designation
Location
Employment Type
Joining Date
Status
Actions

Status badges:
- Active: green.
- On Leave: amber.
- Inactive: grey.
- Terminated: red.

Keep status badges small and restrained.

### 13. FORMS AND MODALS

Standardize all forms.

Input styling:
- Height: approximately 42px.
- Border radius: 7px.
- Border: 1px solid #D8E0D8.
- Background: #FBFAF6.
- Focus border: primary teal.
- Accessible labels.
- Consistent validation messages.

Modal design:
- Clean white/off-white surface.
- Rounded corners.
- Subtle shadow.
- Clear title and description.
- Proper footer actions.
- Responsive width.

Create reusable components for:
- Add Employee.
- Edit Employee.
- Apply Leave.
- Approve Leave.
- Add Department.
- Create Job Opening.
- Add Candidate.
- Create Payroll Run.

### 14. BUTTON DESIGN

Primary:
- Teal background.
- White text.
- Small radius.
- Medium font weight.

Secondary:
- Transparent or surface background.
- Subtle border.
- Dark text.

Tertiary:
- Text-only action.
- Teal text.

Danger:
- Muted red.

Buttons should have:
- Hover states.
- Focus states.
- Disabled states.
- Loading states.
- Appropriate icons.

Do not use excessively rounded pill buttons everywhere.

### 15. CHART DESIGN

Use a consistent chart design throughout the application.

Preferred chart types:
- Line charts.
- Area charts.
- Donut charts.
- Vertical bar charts.
- Horizontal bar charts.

Palette:
- Teal: #197D74.
- Lime: #C7E86B.
- Amber: #D9A52C.
- Sage: #A1C8B9.
- Coral: #E58B78.

Chart appearance:
- Minimal gridlines.
- Muted axis labels.
- Compact legends.
- Clear tooltips.
- Responsive containers.
- Proper empty states.

Avoid 3D charts and unnecessary visual effects.

### 16. ADDITIONAL PAGE DESIGN

The visual system must be applied consistently to every HRMS page.

Do not redesign only the dashboard.

EMPLOYEE MANAGEMENT:
- Employee overview.
- Employee listing.
- Employee profile.
- Personal details.
- Employment information.
- Documents.
- Attendance history.
- Leave history.
- Salary information.
- Performance history.

ATTENDANCE:
- Attendance dashboard.
- Daily attendance.
- Monthly attendance.
- Check-in/check-out.
- Late arrivals.
- Attendance corrections.
- Shift management.

LEAVE:
- Leave dashboard.
- Leave application.
- Leave balance.
- Leave approvals.
- Leave calendar.
- Leave policies.

PAYROLL:
- Payroll dashboard.
- Salary structures.
- Payroll runs.
- Payslips.
- Deductions.
- Tax information.
- Reimbursements.

RECRUITMENT:
- Recruitment dashboard.
- Job openings.
- Candidate listing.
- Candidate profiles.
- Interview scheduling.
- Hiring pipeline.
- Offer management.

PERFORMANCE:
- Goals.
- Appraisals.
- Employee reviews.
- Performance reports.
- Training management.

### 17. RESPONSIVE DESIGN

Desktop:
- Full sidebar.
- Complete header.
- Multi-column dashboards.
- Full data tables.

Tablet:
- Collapsible sidebar.
- Reduced card columns.
- Responsive chart layouts.
- Compact header.

Mobile:
- Off-canvas sidebar.
- Mobile navigation.
- Compact page headers.
- Single-column card layout.
- Horizontally scrollable tables.
- Touch-friendly controls.
- Responsive forms and modals.

Test at:
- 1920px.
- 1440px.
- 1366px.
- 1024px.
- 768px.
- 390px.
- 360px.

No horizontal page overflow.

### 18. DARK MODE

Implement a complete dark theme.

Do not simply invert colors.

Dark theme should have:
- Deep teal-black sidebar.
- Dark charcoal main background.
- Slightly lighter surface cards.
- Muted borders.
- Readable typography.
- Appropriate teal and lime accents.
- Properly styled charts and forms.

Persist theme preference.

Default theme:
Light mode.

### 19. TECHNICAL IMPLEMENTATION REQUIREMENTS

Before modifying anything:

1. Inspect the entire existing repository.
2. Identify the framework and existing architecture.
3. Inspect existing components, routing, styling and dependencies.
4. Identify reusable components.
5. Identify existing API integrations.
6. Understand authentication and role-based access.
7. Prepare a customization plan.
8. Implement the design without unnecessarily replacing existing working functionality.

Important:
The SmartHR FSM reference uses its own React/Vite/Tailwind architecture. Do not copy its build configuration into an existing Next.js application.

Preserve the existing Next.js architecture.

If the project uses:
- Next.js: preserve App Router or Pages Router as currently implemented.
- TypeScript: maintain strict typing.
- Tailwind CSS: use a centralized theme and reusable utility patterns.
- Node.js backend: preserve existing API contracts.
- Database: preserve existing schema and migrations.

Create reusable components:

- AppSidebar
- AppHeader
- PageHeader
- Breadcrumbs
- DashboardHero
- StatCard
- AnalyticsCard
- ChartContainer
- DataTable
- StatusBadge
- SearchInput
- FilterPanel
- DateRangePicker
- NotificationDropdown
- ProfileDropdown
- Modal
- FormField
- EmptyState
- LoadingSkeleton
- ErrorState

Centralize design tokens.

Do not hardcode different color values across individual pages.

### 20. FUNCTIONALITY REQUIREMENTS

All visible controls must work.

Implement:
- Sidebar navigation.
- Sidebar collapse.
- Search interactions.
- Notifications.
- Profile dropdown.
- Theme switching.
- Quick Add.
- Date filters.
- Chart period selection.
- Table filtering.
- Sorting.
- Pagination.
- Modal opening and closing.
- Form validation.
- Export actions.

Never use fake buttons that have no functionality.

Do not introduce mock API success messages for operations that have not actually been completed.

If backend functionality is not available, clearly distinguish demonstration data from real records.

### 21. ACCESSIBILITY AND PERFORMANCE

Follow accessibility best practices.

Requirements:
- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Accessible labels.
- Appropriate ARIA attributes.
- Sufficient contrast.
- Screen-reader-friendly controls.
- Reduced-motion support.

Performance:
- Lazy-load heavy chart components where appropriate.
- Avoid unnecessary re-renders.
- Optimize images and icons.
- Avoid duplicate dependencies.
- Keep components modular.
- Avoid oversized client-side bundles.

### 22. IMPLEMENTATION PHASES

PHASE 1: Repository audit.
Understand the current application.

PHASE 2: Global design system.
Implement typography, colors, spacing, borders and tokens.

PHASE 3: Application shell.
Build sidebar, header and responsive layout.

PHASE 4: Dashboard redesign.
Implement hero, KPIs, charts, workforce analytics and activities.

PHASE 5: HRMS page redesign.
Apply the design system to every existing HRMS module.

PHASE 6: Reusable component architecture.
Standardize cards, forms, tables, badges and modals.

PHASE 7: Interactions.
Ensure all visible controls work.

PHASE 8: Responsive testing.
Verify desktop, tablet and mobile.

PHASE 9: Quality assurance.
Run lint, type checking, production build and resolve errors.

### 23. STRICT DESIGN REQUIREMENTS

The finished application must visually follow the supplied SmartHR FSM reference.

Pay particular attention to:

1. Dark teal sidebar.
2. Warm off-white page background.
3. Dark green grid-based dashboard hero.
4. Lime-green heading accents.
5. Thin-bordered KPI cards.
6. Minimal shadows.
7. Elegant typography.
8. Consistent spacing.
9. Professional chart styling.
10. Compact enterprise navigation.

Do not copy the SmartHR brand identity, logo or proprietary assets. Create an original HRMS identity using the reference as visual inspiration.

Do not remove existing HRMS functionality just to simplify the UI.

Do not replace actual application data with hardcoded demo data.

Do not introduce unnecessary architecture changes.

### 24. FINAL ACCEPTANCE CRITERIA

The work is complete only when:

- The entire application follows one coherent design system.
- The dashboard closely matches the reference's visual direction.
- All HRMS modules use consistent styling.
- Sidebar and header work correctly.
- All cards and charts are responsive.
- Tables are usable.
- Forms and modals work.
- Light and dark modes work.
- No broken navigation exists.
- No horizontal overflow exists.
- No TypeScript errors exist.
- No production build errors exist.
- Existing authentication and backend functionality remain intact.

### FINAL INSTRUCTION

Think like a senior enterprise SaaS product designer and a senior frontend architect.

Do not make superficial styling changes.

Study the reference, inspect the current application, plan the implementation and then execute the customization systematically.

The final result should look like a premium, production-ready HRMS platform with the visual quality of SmartHR FSM and the business functionality of a complete enterprise Human Resource Management System.

Prioritize design consistency, usability, maintainability, scalability and real functionality over decorative effects.