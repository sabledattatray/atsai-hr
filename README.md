# NEXORA HR — Enterprise Human Capital Management Platform

**NEXORA HR** is a unified, multi-tenant enterprise Human Capital Management (HRMS) & ATS platform covering the entire employee lifecycle: recruitment, onboarding, workforce operations, attendance, Indian statutory payroll, performance, and exit management.

---

## 🏛️ Architecture Overview

The system is built as a modular monorepo:

- **Monorepo Management:** `pnpm` workspaces + Turborepo
- **Backend:** [NestJS](https://nestjs.com/) (modular architecture, REST API, OpenAPI/Swagger)
- **Frontend:** [Next.js](https://nextjs.org/) App Router, Tailwind CSS, Lucide Icons, responsive PWA
- **Database:** PostgreSQL with [Prisma ORM](https://www.prisma.io/)
- **Authentication:** Argon2id password hashing + secure HttpOnly cookie session management with refresh token rotation & token family reuse detection
- **Multi-Tenancy:** Isolated tenant resolution by subdomain / header / cookie with tenant-scoped query extensions
- **Role-Based Access Control (RBAC):** Hierarchical permissions across 19 enterprise user roles
- **Audit Logging:** Full enterprise audit trail capturing actor, tenant, entity, action, IP, and timestamp
- **Containerization:** Docker & Docker Compose configured for Hostinger VPS & cloud deployment

---

## 📁 Repository Structure

```
nexora-hr/
├── apps/
│   ├── api/                 # NestJS Backend API (Swagger, Auth, RBAC, Tenants, Audit)
│   └── web/                 # Next.js App Router (Landing, Auth, PWA, Dashboard)
├── packages/
│   ├── database/            # Prisma schema, migrations, tenant extensions & seeders
│   ├── types/               # Shared TypeScript interfaces & DTOs
│   └── validation/          # Shared Zod validation schemas
├── infrastructure/
│   └── docker/              # Nginx reverse proxy & production configs
├── .github/
│   └── workflows/ci.yml     # Automated CI build & testing pipeline
├── docker-compose.yml       # PostgreSQL 16 + Redis 7 + API + Web
└── .env.example             # Environment configuration template
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v20+ (LTS)
- **pnpm**: v9+ (`npm install -g pnpm`)
- **Docker** and **Docker Compose**

### 2. Environment Setup
```bash
# Clone the repository
git clone <repo-url>
cd "Office Portal"

# Copy environment variables
cp .env.example .env
```

### 3. Start Database & Redis with Docker
```bash
docker compose up -d postgres redis
```

### 4. Install Dependencies & Generate Prisma Client
```bash
pnpm install
pnpm db:generate
pnpm db:push
pnpm db:seed
```

### 5. Run Development Servers
```bash
# Runs both Backend API (:4000) and Next.js Web (:3000)
pnpm dev
```

- **Frontend Application:** [http://localhost:3000](http://localhost:3000)
- **API Server:** [http://localhost:4000](http://localhost:4000)
- **Swagger API Documentation:** [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

---

## 🔑 Default Seeded Credentials

### 1. Platform Super Admin
- **Email:** `superadmin@nexorahr.com`
- **Password:** `NexoraSuperAdmin#2026!`
- **Role:** `SUPER_ADMIN` (Universal platform scope)

### 2. Demo Tenant Administrator
- **Tenant Workspace:** `demo` (Nexora Demo Corporation)
- **Email:** `admin@demo.nexorahr.com`
- **Password:** `DemoAdmin#2026!`
- **Role:** `COMPANY_ADMIN`

---

## 🛡️ Multi-Tenant Security & RBAC
- Every tenant workspace has isolated organization records.
- API requests resolve the tenant context via `X-Tenant-Slug` or subdomain.
- Refresh tokens are protected with cryptographic family rotation. If a stolen token is replayed, the entire family is immediately invalidated.
- Passwords are strictly hashed with memory-hard **Argon2id**.

---

## 🗺️ Build Roadmap
1. ✅ **Phase 1: Architecture & Foundation** *(Completed)*
2. ⏳ **Phase 2: Core HR + Organisation** *(Next)*
3. ⏳ **Phase 3: Recruitment + Onboarding (ATS)**
4. ⏳ **Phase 4: Workforce Operations (Attendance, Shifts, Leaves, Payroll)**
5. ⏳ **Phase 5: Advanced HR (Performance, Learning, Assets)**
6. ⏳ **Phase 6: Exit Management & Statutory Compliance**
7. ⏳ **Phase 7: Intelligence, AI & Analytics**
8. ⏳ **Phase 8: Production Launch on Hostinger VPS**
