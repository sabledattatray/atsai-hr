# ATS AI — Hostinger Production Deployment & Optimization Guide

This guide provides end-to-end instructions for deploying the **ATS AI** (Talent & HRMS Cloud) platform to **Hostinger**.

---

## 1. Architecture & Deployment Matrix

| Component | Technology | Production Port | Recommended Hostinger Setup |
| :--- | :--- | :--- | :--- |
| **Frontend Web** | Next.js 15 (App Router, Standalone) | `3000` | Hostinger Node.js Application or Docker |
| **Backend API** | NestJS 11 + Express + Swagger | `4000` | Hostinger Node.js Application or Docker |
| **Database** | PostgreSQL 16 + Prisma ORM | `5432` | Hostinger VPS Postgres, Supabase, or Managed DB |
| **Cache & Queues** | Redis 7 (BullMQ) | `6379` | Hostinger VPS Redis or Upstash |
| **Domain** | `atsai.pro` | `80 / 443 (SSL)` | Hostinger DNS + Cloudflare / Let's Encrypt |

---

## 2. Production Optimizations Applied

1. **Next.js 15 Standalone & Compression**:
   - `output: 'standalone'` configured for containerized and Node.js environments, reducing bundle footprint by over 70%.
   - Enabled native Gzip/Brotli compression (`compress: true`).
   - Disabled `x-powered-by` header for production security.
   - Dynamic sitemap (`/sitemap.xml`) and robots policy (`/robots.txt`) configured for `https://atsai.pro`.

2. **NestJS API Reverse Proxy & CORS**:
   - Enabled `trust proxy` for accurate IP detection, rate limiting, and secure cookie handling behind Hostinger / Nginx / Cloudflare reverse proxies.
   - Full CORS wildcard and explicit domain matching for `atsai.pro`, `*.atsai.pro`, `nexorahr.com`, and localhost development.

3. **Monorepo Package Compilation**:
   - Standardized `tsconfig.json` output directories (`dist/`) across `@nexora/types`, `@nexora/validation`, and `@atsai/config`.
   - Turborepo build caching configured to eliminate redundant builds.

---

## 3. Deployment Option A: Hostinger VPS with Docker Compose (Recommended)

Hostinger VPS provides root access, dedicated CPU/RAM, and isolation for PostgreSQL, Redis, NestJS, and Next.js.

### Step 1: Connect to your Hostinger VPS
```bash
ssh root@YOUR_HOSTINGER_VPS_IP
```

### Step 2: Install Docker & Docker Compose (if not already installed)
```bash
apt-get update && apt-get install -y docker.io docker-compose git
```

### Step 3: Clone Repository & Configure Environment
```bash
git clone https://github.com/sabledattatray/atsai-hr.git /var/www/atsai
cd /var/www/atsai

# Create production environment file
cp .env.example .env
nano .env
```

Ensure the following variables are configured in `.env`:
```env
NODE_ENV=production
BASE_DOMAIN=atsai.pro
FRONTEND_URL=https://atsai.pro
API_URL=https://atsai.pro/api
DATABASE_URL=postgresql://nexora_user:YOUR_STRONG_PASSWORD@postgres:5432/nexora_hr?schema=public
POSTGRES_USER=nexora_user
POSTGRES_PASSWORD=YOUR_STRONG_PASSWORD
POSTGRES_DB=nexora_hr
REDIS_HOST=redis
REDIS_PORT=6379
JWT_ACCESS_SECRET=GENERATE_RANDOM_32_CHAR_STRING
JWT_REFRESH_SECRET=GENERATE_RANDOM_32_CHAR_STRING
COOKIE_SECRET=GENERATE_RANDOM_32_CHAR_STRING
```

### Step 4: Build & Launch Services
```bash
docker compose up -d --build
```

### Step 5: Run Database Migrations & Initial Seed
```bash
# Push database schema to PostgreSQL
docker compose exec api pnpm --filter @nexora/database db:push

# (Optional) Seed demo enterprise data
docker compose exec api pnpm --filter @nexora/database db:seed
```

### Step 6: Verify Container Status
```bash
docker compose ps
docker compose logs -f
```

---

## 4. Deployment Option B: Hostinger Node.js Application (CloudLinux / hPanel)

If running on Hostinger Cloud or Business Web Hosting via the hPanel Node.js Application manager:

### Step 1: Configure External PostgreSQL Database
Hostinger Shared/Business hosting provides MySQL by default. For PostgreSQL:
- Use a managed PostgreSQL instance (e.g., Supabase, Neon, AWS RDS, or Hostinger VPS).
- Update `DATABASE_URL` in your `.env`.

### Step 2: Upload Project Files
Via Hostinger File Manager or Git:
```bash
git clone https://github.com/sabledattatray/atsai-hr.git
cd atsai-hr
pnpm install
pnpm build
```

### Step 3: Start Services with PM2
An enterprise `ecosystem.config.js` is already included in the root of the repository:
```bash
# Install PM2 globally
npm install -g pm2

# Start both API and Web apps
pm2 start ecosystem.config.js --env production

# Save process list to auto-start on server reboot
pm2 save
pm2 startup
```

---

## 5. Reverse Proxy Configuration (Nginx / Hostinger)

Route domain traffic to the frontend and backend services:

```nginx
# Main Application: https://atsai.pro
server {
    server_name atsai.pro www.atsai.pro;

    # Frontend (Next.js)
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Backend API: /api/*
    location /api/ {
        proxy_pass http://127.0.0.1:4000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## 6. Health & Maintenance Commands

```bash
# View API health check
curl http://localhost:4000/api/docs

# Check Next.js status
curl http://localhost:3000/

# PM2 Monitoring
pm2 status
pm2 logs atsai-api
pm2 logs atsai-web

# Restart all services after updates
git pull origin main
pnpm install
pnpm build
pm2 restart all
```
