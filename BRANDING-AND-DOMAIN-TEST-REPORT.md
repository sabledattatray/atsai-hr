# ATS AI — Branding and Domain Test Report
**Canonical Domain:** [https://atsai.pro](https://atsai.pro)  
**Execution Date:** 28 November 2026  
**Environment:** Next.js 15 App Router + NestJS Core API + Neon PostgreSQL  

---

## 1. Test Verification Summary

| Category | Target / Requirement | Verification Method | Status |
| :--- | :--- | :--- | :--- |
| **Brand Identity** | `ATS AI` throughout navigation, login, headers | Visual Browser Inspection + Code Audit | **PASS** |
| **Tagline** | *"One Platform. Every Talent Journey."* | Verified on Marketing & Navigation | **PASS** |
| **Primary Theme** | Royal Blue (`#2563EB`) on all buttons & active states | Visual & CSS `rgb(37, 99, 235)` check | **PASS** |
| **Domain Config** | Centralized `@atsai/config` (`DOMAINS`, `BRAND`, `SEO`) | TypeScript package compiled & linked | **PASS** |
| **Subdomain Routing** | Marketing, App, Careers, API, Admin | Verified via `DOMAIN-ARCHITECTURE.md` | **PASS** |
| **Onboarding Stepper** | 6-Stage Standard Lifecycle | Tested real-time advancement in Chrome | **PASS** |
| **Vertical Scroll** | 9-Section Dashboard scrollable | Tested `PageDown` / `End` key scroll | **PASS** |
| **Hostinger Runbook** | Multi-subdomain Nginx + SSL + Docker | Verified in `HOSTINGER-DEPLOYMENT.md` | **PASS** |
| **Data Preservation** | Zero database / schema destruction | Monorepo models & migrations intact | **PASS** |

---

## 2. Browser Verification Matrix

1. **Marketing Site (`https://atsai.pro` / `/`):**
   - Verified hero title: *"Your Entire Workforce. One Intelligent Platform."*
   - Verified brand mark with neural icon and `ATS AI` badge.
   - Dual CTAs: *"Get Started"* and *"Book a Demo"*.
   - 6 feature pillars with links to subdomains.

2. **Application Workspace (`https://app.atsai.pro` / `/dashboard`):**
   - Verified `AppSidebar.tsx` displaying `ATS AI` with tagline `Talent & HRMS Cloud`.
   - Dynamic real-time greeting: *"Good afternoon, Avery."*
   - Synchronized live clock in Network Pulse widget (`16:xx`).
   - All 5 KPI cards with balanced `24px` padding and royal blue indicators.

3. **Candidate Experience (`https://careers.atsai.pro` / `/recruitment/onboarding`):**
   - Standard 6-Stage Lifecycle stepper:
     `Interview Scheduled` ➔ `Selection` ➔ `Offer Released` ➔ `Offer Accepted` ➔ `Joining` ➔ `Induction`
   - Real-time stage advancement with toast alerts and live audit stream.
