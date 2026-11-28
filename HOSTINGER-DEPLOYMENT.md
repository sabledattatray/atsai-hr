# ATS AI — Hostinger VPS Production Deployment Guide
**Product:** ATS AI  
**Canonical Domain:** [https://atsai.pro](https://atsai.pro)  
**Host:** Hostinger VPS (KVM 2 / KVM 4 / KVM 8 Recommended)  
**Operating System:** Ubuntu 22.04 / 24.04 LTS  

---

## 1. Prerequisites & Hostinger DNS Records

In your **Hostinger hPanel** (or Cloudflare DNS dashboard), configure the following DNS records pointing to your Hostinger VPS static IPv4 address (`YOUR_VPS_IP`):

| Type | Name / Host | Value / Target | TTL | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` | `YOUR_VPS_IP` | 300 | `atsai.pro` (Marketing Site) |
| **A** | `app` | `YOUR_VPS_IP` | 300 | `app.atsai.pro` (Employer Portal) |
| **A** | `careers` | `YOUR_VPS_IP` | 300 | `careers.atsai.pro` (Candidate Portal) |
| **A** | `api` | `YOUR_VPS_IP` | 300 | `api.atsai.pro` (NestJS REST API) |
| **A** | `admin` | `YOUR_VPS_IP` | 300 | `admin.atsai.pro` (Super Administration) |

---

## 2. Server Provisioning Script (Ubuntu 22.04 / 24.04)

SSH into your Hostinger VPS and execute the bootstrap script:

```bash
# 1. Update system packages
sudo apt update && sudo apt upgrade -y

# 2. Install Git, Docker, Docker Compose, Nginx, and Certbot
sudo apt install -y git curl ufw nginx certbot python3-certbot-nginx

# 3. Install Docker Engine
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# 4. Configure Firewall (UFW)
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
```

---

## 3. Clone Repository & Setup Environment

```bash
# 1. Clone repository
git clone https://github.com/sabledattatray/atsai-hr.git /opt/atsai-hr
cd /opt/atsai-hr

# 2. Configure Production Secrets
cat << 'EOF' > .env
NODE_ENV=production
PORT=4000
DATABASE_URL="postgresql://atsai_user:SECURE_PASSWORD@postgres:5432/atsai_db?schema=public"
REDIS_URL="redis://redis:6379"
JWT_SECRET="SUPER_SECRET_RANDOM_KEY_AT_LEAST_64_CHARS"
JWT_EXPIRATION="15m"
JWT_REFRESH_EXPIRATION="7d"

# Domain Configuration
NEXT_PUBLIC_MARKETING_URL="https://atsai.pro"
NEXT_PUBLIC_APP_URL="https://app.atsai.pro"
NEXT_PUBLIC_CAREERS_URL="https://careers.atsai.pro"
NEXT_PUBLIC_API_URL="https://api.atsai.pro"
NEXT_PUBLIC_ADMIN_URL="https://admin.atsai.pro"
EOF
```

---

## 4. Complete Nginx Multi-Subdomain Reverse Proxy

Create `/etc/nginx/sites-available/atsai.pro.conf`:

```nginx
# Upstream Next.js Frontend (Port 3000)
upstream nextjs_frontend {
    server 127.0.0.1:3000;
    keepalive 64;
}

# Upstream NestJS Backend (Port 4000)
upstream nestjs_api {
    server 127.0.0.1:4000;
    keepalive 64;
}

# 1. Marketing Website: atsai.pro & www.atsai.pro
server {
    server_name atsai.pro www.atsai.pro;

    location / {
        proxy_pass http://nextjs_frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# 2. Employer HRMS Portal: app.atsai.pro
server {
    server_name app.atsai.pro;

    location / {
        proxy_pass http://nextjs_frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# 3. Candidate Career Portal: careers.atsai.pro
server {
    server_name careers.atsai.pro;

    location / {
        proxy_pass http://nextjs_frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}

# 4. Core Backend API: api.atsai.pro
server {
    server_name api.atsai.pro;

    location / {
        proxy_pass http://nestjs_api;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        client_max_body_size 50M;
    }
}

# 5. Super Administration: admin.atsai.pro
server {
    server_name admin.atsai.pro;

    location / {
        proxy_pass http://nextjs_frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable the Nginx configuration and provision free Let's Encrypt SSL certificates:

```bash
sudo ln -s /etc/nginx/sites-available/atsai.pro.conf /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Generate SSL Certificates for all 5 subdomains
sudo certbot --nginx -d atsai.pro -d www.atsai.pro -d app.atsai.pro -d careers.atsai.pro -d api.atsai.pro -d admin.atsai.pro
```

---

## 5. Docker Orchestration

Launch the full stack on the Hostinger VPS:

```bash
cd /opt/atsai-hr
docker compose -f docker-compose.prod.yml up -d --build
```

Health check verification:
```bash
curl -I https://atsai.pro
curl -I https://api.atsai.pro/health
```
