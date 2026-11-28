import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../database/prisma.service';

declare global {
  namespace Express {
    interface Request {
      tenant?: {
        id: string;
        slug: string;
        name: string;
        status: string;
        plan: string;
      } | null;
    }
  }
}

@Injectable()
export class TenantMiddleware implements NestMiddleware {
  constructor(private readonly prisma: PrismaService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    let tenantSlug: string | undefined;
    let tenantId = req.headers['x-tenant-id'] as string;

    if (!tenantId) {
      tenantSlug = req.headers['x-tenant-slug'] as string;
    }

    // Try resolving from host subdomain (e.g., demo.nexorahr.com or demo.localhost)
    if (!tenantId && !tenantSlug && req.hostname) {
      const parts = req.hostname.split('.');
      if (parts.length > 2 && parts[0] !== 'www' && parts[0] !== 'api') {
        tenantSlug = parts[0];
      }
    }

    if (tenantId) {
      const tenant = await this.prisma.client.tenant.findUnique({
        where: { id: tenantId },
        select: { id: true, slug: true, name: true, status: true, plan: true },
      });
      if (tenant) {
        req.tenant = tenant;
      }
    } else if (tenantSlug) {
      const tenant = await this.prisma.client.tenant.findUnique({
        where: { slug: tenantSlug },
        select: { id: true, slug: true, name: true, status: true, plan: true },
      });
      if (tenant) {
        req.tenant = tenant;
      }
    }

    next();
  }
}
