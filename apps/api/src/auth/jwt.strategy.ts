import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { Request } from 'express';
import { PrismaService } from '../database/prisma.service';
import { JwtPayload, SessionUser } from '@nexora/types';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          let token = null;
          if (request && request.cookies) {
            token = request.cookies['accessToken'];
          }
          if (!token && request.headers.authorization) {
            const parts = request.headers.authorization.split(' ');
            if (parts.length === 2 && parts[0] === 'Bearer') {
              token = parts[1];
            }
          }
          return token;
        },
      ]),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_ACCESS_SECRET || 'super_secret_jwt_access_key_change_in_production_min_32_chars',
    });
  }

  async validate(payload: JwtPayload): Promise<SessionUser> {
    const user = await this.prisma.client.user.findUnique({
      where: { id: payload.sub },
      include: {
        employee: {
          select: { id: true },
        },
        memberships: {
          include: {
            tenant: true,
          },
        },
        userRoles: {
          include: {
            role: {
              include: {
                permissions: {
                  include: {
                    permission: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!user || user.status !== 'ACTIVE') {
      throw new UnauthorizedException('User account is inactive or not found');
    }

    // Determine tenant context
    const currentTenantId = payload.tenantId || user.memberships[0]?.tenantId || null;
    const currentMembership = user.memberships.find((m) => m.tenantId === currentTenantId);

    // Extract roles for this tenant (or global roles)
    const activeRoles = user.userRoles
      .filter((ur) => !ur.tenantId || ur.tenantId === currentTenantId)
      .map((ur) => ur.role.code);

    if (user.isSuperAdmin && !activeRoles.includes('SUPER_ADMIN')) {
      activeRoles.push('SUPER_ADMIN');
    }

    // Extract permissions
    const permissions = new Set<string>();
    user.userRoles
      .filter((ur) => !ur.tenantId || ur.tenantId === currentTenantId)
      .forEach((ur) => {
        ur.role.permissions.forEach((rp) => {
          permissions.add(rp.permission.code);
        });
      });

    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      avatarUrl: user.avatarUrl,
      tenantId: currentTenantId,
      tenantSlug: currentMembership?.tenant?.slug ?? null,
      tenantName: currentMembership?.tenant?.name ?? null,
      roles: activeRoles,
      permissions: Array.from(permissions),
      isSuperAdmin: user.isSuperAdmin,
      employeeId: user.employee?.id ?? null,
    };
  }
}
