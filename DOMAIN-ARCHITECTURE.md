# ATS AI — Domain Architecture Specification
**Primary Canonical Domain:** [https://atsai.pro](https://atsai.pro)  
**Product:** ATS AI  
**Version:** 1.0.0 Production  

---

## 1. Domain Topology & Routing Matrix

ATS AI operates on a multi-subdomain topology separating public discovery, authenticated enterprise operations, candidate interactions, and platform administration.

```
                    Internet (Client Requests)
                               │
                               ▼
                   Cloudflare / Hostinger DNS
                               │
                               ▼
                   Nginx Reverse Proxy (:80 / :443)
                               │
         ┌─────────────────────┼─────────────────────┬─────────────────────┐
         ▼                     ▼                     ▼                     ▼
     atsai.pro           app.atsai.pro        careers.atsai.pro      api.atsai.pro
   (Marketing)            (Enterprise)           (Candidate)          (NestJS Core)
   Next.js :3000         Next.js :3000          Next.js :3000         Node.js :4000
                                                                           │
                                                                   ┌───────┴───────┐
                                                                   ▼               ▼
                                                              PostgreSQL         Redis
                                                             (Multi-Tenant)    (BullMQ)
```

---

## 2. Subdomain Breakdown & Entitlements

| Subdomain | Target Audience | Primary Function | Access Control |
| :--- | :--- | :--- | :--- |
| **`https://atsai.pro`** | Public & Prospective Buyers | Marketing landing, platform overview, pricing, solutions, documentation. | Public (No auth required) |
| **`https://app.atsai.pro`** | Companies, HR Admins, Managers, Employees | Authenticated workspace: HR dashboard, employees, attendance, leave, payroll, expenses, performance, fleet. | Protected: JWT Cookie + Tenant Context |
| **`https://careers.atsai.pro`** | Job Seekers & Candidates | Public job listings, resume submission, candidate tracking, interview schedules, offer counter-signing. | Candidate Auth (Isolated from HR data) |
| **`https://api.atsai.pro`** | Client Frontends & Integrations | REST API engine, OpenAPI docs (`/api/docs`), webhooks, authentication rotation. | Bearer JWT / API Key + Rate Limiting |
| **`https://admin.atsai.pro`** | Platform Super-Administrators | Multi-tenant governance, billing subscriptions, global feature toggles, telemetry audits. | Restricted: `isSuperAdmin === true` ONLY |

---

## 3. Session & Cross-Subdomain Cookie Configuration

To maintain strict tenant isolation and security:

```ts
// Production Cookie Settings
const cookieConfig = {
  name: 'atsai_session',
  domain: '.atsai.pro',          // Allows seamless SSO between app.atsai.pro and careers.atsai.pro
  httpOnly: true,               // Blocks client-side JavaScript access (XSS prevention)
  secure: true,                 // Requires HTTPS
  sameSite: 'lax',              // Mitigates CSRF attacks while allowing top-level navigation
  maxAge: 7 * 24 * 60 * 60,     // 7 days with sliding refresh rotation
  path: '/',
};
```

### Candidate Data Isolation Decision
- Candidates authenticating on `careers.atsai.pro` are assigned the `CANDIDATE` role.
- The RBAC guard in `packages/validation` blocks any user with role `CANDIDATE` from accessing `app.atsai.pro` or `admin.atsai.pro` endpoints.
- Employer personnel cannot view private candidate passwords or unassociated tenant profiles.

---

## 4. Local Development Fallbacks

In local development, all subdomains map cleanly onto local ports without requiring manual `/etc/hosts` DNS overrides:

| Production Subdomain | Localhost Route Mapping |
| :--- | :--- |
| `https://atsai.pro` | `http://localhost:3000` (Marketing Homepage) |
| `https://app.atsai.pro` | `http://localhost:3000/dashboard` |
| `https://careers.atsai.pro` | `http://localhost:3000/recruitment` |
| `https://api.atsai.pro` | `http://localhost:4000` (Swagger: `http://localhost:4000/api/docs`) |
| `https://admin.atsai.pro` | `http://localhost:3000/settings` |

All resolution is dynamically handled via `@atsai/config` (`DOMAINS.marketing`, `DOMAINS.app`, `DOMAINS.careers`, `DOMAINS.api`, `DOMAINS.admin`).
