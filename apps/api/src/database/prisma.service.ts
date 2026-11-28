import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { prisma, getTenantPrisma } from '@nexora/database';

@Injectable()
export class PrismaService implements OnModuleInit, OnModuleDestroy {
  public client = prisma;

  async onModuleInit() {
    await this.client.$connect();
  }

  async onModuleDestroy() {
    await this.client.$disconnect();
  }

  /**
   * Returns a tenant-isolated Prisma client extension that guarantees tenant isolation
   */
  forTenant(tenantId: string) {
    return getTenantPrisma(tenantId);
  }
}
