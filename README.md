<div align="center">

# ⚡ ATS AI — Enterprise AI-Powered HRMS & ATS Platform

### *One Platform. Every Talent Journey.*
**Official Canonical Domain:** [https://atsai.pro](https://atsai.pro)

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![NestJS 11](https://img.shields.io/badge/NestJS-11.0-ea2845?style=for-the-badge&logo=nestjs)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169e1?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-6.4-2d3748?style=for-the-badge&logo=prisma)](https://www.prisma.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Docker Ready](https://img.shields.io/badge/Docker-Ready-2496ed?style=for-the-badge&logo=docker)](https://www.docker.com/)
[![Turborepo](https://img.shields.io/badge/Turborepo-Monorepo-ef4444?style=for-the-badge&logo=turborepo)](https://turbo.build/)

<p align="center">
  <a href="#-domain-architecture">Domain Architecture</a> •
  <a href="#-key-capabilities">Key Capabilities</a> •
  <a href="#-visual-design-system">Design System</a> •
  <a href="#-architecture--monorepo-structure">Architecture</a> •
  <a href="#-interactive-modules-32-routes">Module Catalog</a> •
  <a href="#-hostinger-deployment">Deployment</a>
</p>

---

</div>

## 🌐 Official Domain Architecture

| Subdomain | Environment | Primary Role | Service |
| :--- | :--- | :--- | :--- |
| **`https://atsai.pro`** | Production | Public Marketing, Platform Overview, Pricing & Solutions | Next.js :3000 |
| **`https://app.atsai.pro`** | Production | Authenticated Enterprise HRMS, Workforce & Analytics | Next.js :3000 |
| **`https://careers.atsai.pro`** | Production | Candidate Experience, Job Applications & Lifecycle Radar | Next.js :3000 |
| **`https://api.atsai.pro`** | Production | Core NestJS REST API, OpenAPI Docs & Webhooks | NestJS :4000 |
| **`https://admin.atsai.pro`** | Production | Platform Super-Administration & Tenant Governance | Next.js :3000 |

---

## 🌟 Executive Summary

**ATS AI** is a next-generation, enterprise-ready, AI-powered talent acquisition and human resource management platform designed to manage the complete employee lifecycle — from workforce planning and job publishing to recruitment, candidate selection, onboarding, employee management, payroll, performance, workforce analytics, compliance, and employee exit.

The platform combines an **ATS Candidate Radar**, **Field Service Management (FSM)** dispatch grid, and **India-First Statutory Payroll Compliance (PF/ESI/PT/TDS)** into a single unified cloud ecosystem.

---

## 🎨 Visual Design System

The platform strictly implements the **ATS AI Royal Blue Design System**:

```
Primary Palette
├── Primary Brand Blue:      #2563EB (Hover: #1D4ED8, Soft: #EFF6FF)
├── Accent Electric Blue:    #60A5FA / #3B82F6 (Glow badges & chamfer highlights)
├── Deep Midnight Slate:     #0F172A / #0B132B (Sidebar & Dark Operations Header)
├── Warning & Amber Accents: #D9A52C (Pending reviews & alerts)
├── Warm Neutral Canvas:     #F3F2EA (Secondary Surface: #FBFAF6)
└── Clean Borders:           #D8E0D8 / #C5D2CA (Dark: #1E3A8A / #334155)
```

- **Hero Operations Chamfer:** Diagonal geometry cutouts on the bottom-left of the welcome banner and top-right of the telemetry pulse widget.
- **5-Column Metric Grid:** Single-row horizontal KPI cards with real-time progress bars for Active Jobs, Field Technicians, SLA Compliance, Attendance, and Revenue.
- **Fluid Layout Width:** True edge-to-edge full fluid viewport width without artificial container constraints.
- **Typography Matrix:** `Manrope` for clean data readability, `Bricolage Grotesque` for commanding hero titles, and `DM Mono` for live numerical telemetry and timestamps.

---

## 🏛️ Architecture & Monorepo Structure

Built with **Turborepo** and **pnpm workspaces** for strict boundaries, high-speed cached builds, and shared code reuse:

```
atsai-hr/
├── apps/
│   ├── api/                     # NestJS 11 Modular REST API
│   │   ├── src/
│   │   │   ├── auth/            # Argon2id, HttpOnly refresh token rotation & reuse detection
│   │   │   ├── common/          # Tenant resolution, RBAC guards, audit interceptor
│   │   │   ├── database/        # Multi-tenant Prisma client extension provider
│   │   │   ├── employees/       # Core HR records, profiles, hierarchy & timeline
│   │   │   └── organisations/   # Multi-tenant branches, departments, grades & designations
│   │   └── tsconfig.json
│   └── web/                     # Next.js 15 App Router Frontend
│       ├── app/
│       │   ├── (auth)/          # Login, Register, Lock Screen
│       │   └── (dashboard)/     # 32 Live routes across Operations, HR, ATS, Inventory, Fleet
│       ├── components/
│       │   ├── shell/           # Interactive AppSidebar (10 groups) & dynamic AppHeader
│       │   └── ui/              # StatCard, StatusBadge, DataTable, Modal, FormField
│       └── tailwind.config.js
├── packages/
│   ├── database/                # Prisma ORM schema, Neon connection pooling & seeders
│   ├── types/                   # Cross-application shared TypeScript interfaces & DTOs
│   └── validation/              # Shared Zod validation schemas
├── infrastructure/
│   └── docker/                  # Production Nginx reverse proxy & container manifests
├── docker-compose.yml           # PostgreSQL 16 + Redis 7 + API + Web stack
└── turbo.json                   # Pipeline build & dev task orchestration
```

---

## ⚡ Interactive Modules (32 Real Working Routes)

Every item on the sidebar navigation connects to a dedicated, production-compiled route:

### 1. Operations & Field Service
- **`/dashboard` — Operations Command Center:** Real-time throughput curves (7D / 30D / 3M / 12M), 248-employee capacity donut, shift coverage meters, and 5 KPI cards.
- **`/field-service` — Dispatch & Telemetry:** Real-time dispatch orders, technician SLA tracking, GPS status, and route assignments.
- **`/inventory` — Parts & Trunk Stock:** Warehouse SKU tracking ($482.5K stock value), technician van reserves, and automated reorder triggers.
- **`/fleet` — Vehicles & Route Telemetry:** EV van charge tracking, driver assignments, route zones, and preventive maintenance flags.

### 2. Core HR & Workforce Management
- **`/employees` — Workforce Directory:** Multi-filter directory (Department, Status, Search) with direct employee profile dossiers (`/employees/[id]`) and onboarding wizard (`/employees/new`).
- **`/attendance` — Attendance Register:** 6 status snapshot cards, 11-column daily register, punch exception alerts, and overtime calculations.
- **`/leave` — Leave & Time-Off:** Balance quotas, upcoming company holidays, and one-click manager **Approve / Reject** actions.
- **`/shifts` — 24/7 Rostering:** Rotational shifts (Morning 06:00-14:00, General 09:00-18:00, Evening 14:00-22:00) with live coverage percentages.
- **`/organization` — Master Setup:** Department hierarchies, hierarchical designations (Level 1–10), branch offices, and job grade bands.
- **`/documents` — Encrypted Document Vault:** AES-256 secure storage for company policies, offer letter templates, and compliance forms.

### 3. Talent Acquisition & ATS Pipeline
- **`/recruitment` — Job Requisitions:** Open position directory, applicants count, department breakdown, and requisition creation.
- **`/recruitment/candidates` — Candidate Pool:** Applicant scoring, resume dossiers, years of experience, and hiring stage badges.
- **`/recruitment/interviews` — Interview Schedules:** Panel assignments, Google Meet video integration, and interview stage scorecards.
- **`/recruitment/onboarding` — Zero-Day Onboarding:** Checklist progress bars, hardware asset allocation, and orientation buddy pairing.

### 4. Payroll, Compensation & Expenses
- **`/payroll` — Salary Execution:** Gross commitment ($248.6K), processed salaries (94%), statutory deductions ($32.4K), and payslip PDF generator.
- **`/expenses` — Claims & Reimbursements:** Merchant expense submission, receipt attachments, tax compliance verification, and direct payouts.

### 5. AI Copilot, Analytics & Settings
- **`/ai` — Workforce Intelligence Copilot:** Natural language assistant for dispatch route optimization and predictive attendance anomaly detection.
- **`/reports` — Analytics Export Catalog:** Pre-configured PDF, XLSX, and CSV generation for HR, Field Service, Payroll, and Inventory.
- **`/settings` — Global Configuration:** Organization branding, fiscal calendar, currency formatting.
- **`/settings/roles` — Role-Based Access Control:** Granular permission matrices for 19 enterprise roles.
- **`/settings/workflow` — Workflow Automation Engine:** Multi-level conditional approval ladders for leaves, expenses, and job offers.
- **`/lock-screen` — Session Lock:** Fast PIN/password security lock with instant workspace resume.

---

## 🔒 Enterprise Security & Compliance

- **Authentication Architecture:** Password hashing with **Argon2id** (memory cost: 65,536 KiB, parallelism: 4).
- **Session Management:** Secure, HttpOnly, SameSite cookies with short-lived JWT access tokens (15m) and sliding refresh tokens (7d).
- **Refresh Token Rotation:** Token family tracking with automatic reuse detection that invalidates the entire token family if replay attacks are attempted.
- **Multi-Tenant Isolation:** Complete row-level tenant isolation via Prisma Client extensions (`tenantId` automatic filtering on every query).
- **Indian Statutory Engine:** Hardened rules for Provident Fund (PF), Employee State Insurance (ESI), Professional Tax (PT), and New/Old Tax Regimes.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js**: v20.x or v22.x (LTS recommended)
- **pnpm**: v9+ or v10+ (`npm install -g pnpm`)
- **PostgreSQL**: v16+ (or pooled cloud instance like Neon)

### 1. Clone & Install
```bash
git clone https://github.com/sabledattatray/atsai-hr.git
cd atsai-hr
pnpm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Ensure your database connection string and JWT secrets are populated:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/atsai_hr?schema=public"
JWT_ACCESS_SECRET="your-ultra-secure-access-secret-32-chars-min"
JWT_REFRESH_SECRET="your-ultra-secure-refresh-secret-32-chars-min"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

### 3. Database Migration & Seed
```bash
# Push schema to database
pnpm --filter @nexora/database db:push

# Seed enterprise roles, permissions, demo tenant, and employees
pnpm --filter @nexora/database db:seed
```

### 4. Run Development Stack
```bash
pnpm dev
```
- **Web Portal:** [http://localhost:3000](http://localhost:3000)
- **REST API:** [http://localhost:4000](http://localhost:4000)
- **Swagger Documentation:** [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

### Default Demo Credentials
- **Email:** `admin@demo.nexorahr.com`
- **Password:** `DemoAdmin#2026!`
- **Role:** Company Admin / HR Director

---

## 🚢 Production Deployment

### Docker Stack (Production)
```bash
docker compose up -d --build
```
This spins up:
- PostgreSQL 16 database with persistent volume
- Redis 7 for high-speed background job processing
- NestJS API container running production Node.js runtime
- Next.js 15 App Router production standalone server

### Hostinger VPS Deployment
1. Provision Ubuntu 22.04 / 24.04 LTS on Hostinger VPS.
2. Install Docker, Docker Compose, and Git.
3. Clone repository and run `docker compose up -d`.
4. Point DNS A-records (`@`, `*.yourdomain.com`) to VPS IP.
5. Issue SSL with Certbot / Let's Encrypt Nginx reverse proxy.

---

## 📄 License & Attribution

Distributed under the **MIT License**. Engineered by **Dattatray Sable** for high-scale enterprise Human Resource Management and AI Operations.
