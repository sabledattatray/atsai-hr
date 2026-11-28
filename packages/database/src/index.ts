import { PrismaClient, Prisma } from '@prisma/client';

export * from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

/**
 * Creates a tenant-scoped Prisma client extension that automatically injects
 * tenantId into queries for multi-tenant safety.
 */
export function getTenantPrisma(tenantId: string) {
  return prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }: any) {
          const tenantModels = [
            'Organisation',
            'Branch',
            'Department',
            'Designation',
            'JobGrade',
            'CostCentre',
            'Employee',
            'EmployeeDocument',
            'EmployeeTimeline',
            'UserTenantMembership',
            'UserRoleMapping',
            'UserSession',
            'RefreshToken',
            'AuditLog',
          ];

          if (tenantModels.includes(model)) {
            if (['findFirst', 'findMany', 'count', 'groupBy', 'aggregate'].includes(operation)) {
              args.where = { ...args?.where, tenantId };
            } else if (['create', 'createMany'].includes(operation)) {
              if (args?.data) {
                if (Array.isArray(args.data)) {
                  args.data = args.data.map((item: any) => ({ ...item, tenantId }));
                } else {
                  args.data = { ...args.data, tenantId };
                }
              }
            } else if (['update', 'updateMany', 'delete', 'deleteMany', 'upsert'].includes(operation)) {
              args.where = { ...args?.where, tenantId };
            }
          }
          return query(args);
        },
      },
    },
  });
}
