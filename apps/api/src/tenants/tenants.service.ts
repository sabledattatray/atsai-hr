import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class TenantsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  async findAll() {
    return this.prisma.client.tenant.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        slug: true,
        domain: true,
        status: true,
        plan: true,
        createdAt: true,
        _count: {
          select: {
            memberships: true,
            organisations: true,
          },
        },
      },
    });
  }

  async findBySlug(slug: string) {
    const tenant = await this.prisma.client.tenant.findUnique({
      where: { slug },
      include: {
        organisations: true,
      },
    });

    if (!tenant) {
      throw new NotFoundException(`Tenant with slug "${slug}" not found`);
    }

    return tenant;
  }

  async findById(id: string) {
    const tenant = await this.prisma.client.tenant.findUnique({
      where: { id },
    });

    if (!tenant) {
      throw new NotFoundException(`Tenant not found`);
    }

    return tenant;
  }

  async createTenant(data: {
    name: string;
    slug: string;
    plan?: 'STARTER' | 'PROFESSIONAL' | 'ENTERPRISE';
  }, actorUserId?: string) {
    const existing = await this.prisma.client.tenant.findUnique({
      where: { slug: data.slug },
    });

    if (existing) {
      throw new ConflictException(`Tenant slug "${data.slug}" is already in use`);
    }

    const tenant = await this.prisma.client.tenant.create({
      data: {
        name: data.name,
        slug: data.slug,
        plan: data.plan ?? 'STARTER',
      },
    });

    await this.audit.log({
      tenantId: tenant.id,
      userId: actorUserId,
      action: 'TENANT_CREATE',
      entity: 'Tenant',
      entityId: tenant.id,
      details: { name: tenant.name, slug: tenant.slug },
    });

    return tenant;
  }
}
