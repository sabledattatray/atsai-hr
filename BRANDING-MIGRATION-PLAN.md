# ATS AI — Brand Migration & Domain Integration Plan
**Product:** ATS AI  
**Canonical Domain:** [https://atsai.pro](https://atsai.pro)  
**Tagline:** *One Platform. Every Talent Journey.*  
**Version:** 1.0.0 Enterprise  
**Status:** In Progress (Execution Mode)

---

## 1. Executive Summary & Objective

This document defines the formal repository audit, architecture, and step-by-step transition roadmap migrating all legacy placeholders (`NEXORA HR`, `SmartHR FSM`) to **ATS AI** across the entire monorepo, its database schemas, APIs, client applications, SEO configurations, and multi-subdomain cloud infrastructure.

### The 5 Subdomain Architecture
| Subdomain | Environment Variable | Service Mapping |
| :--- | :--- | :--- |
| **`atsai.pro`** | `NEXT_PUBLIC_MARKETING_URL` | Public Marketing & Solutions Website |
| **`app.atsai.pro`** | `NEXT_PUBLIC_APP_URL` | Authenticated HCM / HRMS Enterprise Portal |
| **`careers.atsai.pro`** | `NEXT_PUBLIC_CAREERS_URL` | Public Candidate Career Portal & ATS Tracking |
| **`api.atsai.pro`** | `NEXT_PUBLIC_API_URL` | NestJS Core API Engine (PostgreSQL / BullMQ) |
| **`admin.atsai.pro`** | `NEXT_PUBLIC_ADMIN_URL` | Multi-Tenant Platform Super-Administration |

---

## 2. Monorepo Brand Migration Matrix

| Component / Layer | Legacy Value | New ATS AI Target | Migration Action |
| :--- | :--- | :--- | :--- |
| **Package Names** | `@nexora/*` | `@atsai/*` (with backward-compatible aliases) | Create `@atsai/config` for centralized brand constants |
| **Sidebar Brand Mark** | `SmartHR FSM` | **`ATS AI`** | Update `AppSidebar.tsx` with neural SVG logo mark & badge |
| **Browser Title** | `NEXORA HR — Enterprise...` | `ATS AI — One Platform. Every Talent Journey.` | Update `RootLayout` metadata & dynamic `%s \| ATS AI` |
| **Theme System** | Forest Green / Lime | **Royal Blue (`#2563EB`) & Midnight Slate (`#0F172A`)** | Applied globally across tokens & components |
| **System Emails** | `admin@demo.nexorahr.com` | `support@atsai.pro` / `careers@atsai.pro` | Parameterize in centralized config |
| **API Endpoints** | `localhost:4000/api` | `https://api.atsai.pro/api/v1` | Centralized via `packages/config/domains.ts` |
| **Database Tenant** | Multi-tenant schema | Multi-tenant schema preserved | Retain schema isolation, no destructive alterations |

---

## 3. Step-by-Step Implementation Roadmap

```mermaid
flowchart TD
    A["Phase 1: Repository Audit & Planning"] --> B["Phase 2: Brand Foundation & @atsai/config"]
    B --> C["Phase 3: Domain Architecture & Subdomain Router"]
    C --> D["Phase 4: Application Identity Migration"]
    D --> E["Phase 5: Multi-Portal Experiences (App, Careers, Admin)"]
    E --> F["Phase 6: Hostinger VPS & Nginx Proxy Deployment"]
    F --> G["Phase 7: Verification & Test Report"]
```

### Phase Breakdown
1. **Phase 1 — Repository Audit & Planning (Complete):**
   - Catalog existing routes (32 pages), monorepo packages, and brand references.
   - Deliverable: `BRANDING-MIGRATION-PLAN.md`.
2. **Phase 2 — Brand Foundation (In Progress):**
   - Establish `@atsai/config` package (`brand.ts`, `domains.ts`, `seo.ts`).
   - Deliver logo SVG assets and update `AppSidebar` and `AppHeader`.
3. **Phase 3 — Domain Architecture (In Progress):**
   - Document Nginx reverse proxy mappings, SSL configurations, and CORS policies.
   - Deliverable: `DOMAIN-ARCHITECTURE.md`.
4. **Phase 4 — Application Identity Migration:**
   - Replace title strings, headers, and metadata across all views.
5. **Phase 5 — Website and Multi-Portal Experience:**
   - Configure marketing landing, authenticated dashboard, and candidate career experience.
6. **Phase 6 — Hostinger Deployment:**
   - Nginx server blocks for `atsai.pro`, `app.atsai.pro`, `careers.atsai.pro`, `api.atsai.pro`, `admin.atsai.pro`.
   - Deliverable: `HOSTINGER-DEPLOYMENT.md`.
7. **Phase 7 — Verification & Testing:**
   - Full build compilation, automated test verification, and status report.
   - Deliverables: `BRANDING-AND-DOMAIN-TEST-REPORT.md`, `DEVELOPMENT-STATUS.md`.

---

## 4. Preservation & Non-Regression Commitments
- **Zero Data Loss:** Database models (`User`, `Employee`, `Department`, `Shift`, `Payroll`) remain intact.
- **Tenant Isolation:** Prisma multi-tenant queries filtering on `tenantId` are preserved.
- **Local Dev Compatibility:** Full compatibility with `http://localhost:3000` and `http://localhost:4000` via fallback domain resolution.
