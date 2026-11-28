import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  BadRequestException,
  ForbiddenException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../database/prisma.service';
import { AuditService } from '../audit/audit.service';
import * as argon2 from 'argon2';
import * as crypto from 'crypto';
import { LoginInput, RegisterTenantInput } from '@nexora/validation';
import { JwtPayload, SessionUser } from '@nexora/types';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly audit: AuditService,
  ) {}

  /**
   * User login with Argon2id and Refresh Token Rotation
   */
  async login(input: LoginInput, ipAddress?: string, userAgent?: string) {
    const user = await this.prisma.client.user.findUnique({
      where: { email: input.email.toLowerCase() },
      include: {
        memberships: {
          include: { tenant: true },
        },
        userRoles: {
          include: { role: true },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    if (user.status !== 'ACTIVE') {
      throw new ForbiddenException(`Account is ${user.status.toLowerCase()}`);
    }

    const isValidPassword = await argon2.verify(user.passwordHash, input.password);
    if (!isValidPassword) {
      await this.audit.log({
        userId: user.id,
        action: 'AUTH_LOGIN_FAILED',
        entity: 'User',
        entityId: user.id,
        details: { reason: 'Incorrect password' },
        ipAddress,
        userAgent,
      });
      throw new UnauthorizedException('Invalid email or password');
    }

    // Resolve tenant
    let targetTenantId: string | null = null;
    let targetTenant = null;

    if (input.tenantSlug) {
      targetTenant = await this.prisma.client.tenant.findUnique({
        where: { slug: input.tenantSlug },
      });
      if (!targetTenant) {
        throw new BadRequestException(`Tenant "${input.tenantSlug}" does not exist`);
      }
      targetTenantId = targetTenant.id;
    } else if (user.memberships.length > 0) {
      targetTenant = user.memberships[0].tenant;
      targetTenantId = targetTenant.id;
    }

    const roles = user.userRoles
      .filter((ur) => !ur.tenantId || ur.tenantId === targetTenantId)
      .map((ur) => ur.role.code);

    if (user.isSuperAdmin && !roles.includes('SUPER_ADMIN')) {
      roles.push('SUPER_ADMIN');
    }

    // Generate tokens
    const tokens = await this.generateTokenPair({
      userId: user.id,
      email: user.email,
      tenantId: targetTenantId,
      roles,
      isSuperAdmin: user.isSuperAdmin,
    });

    // Update last login
    await this.prisma.client.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    await this.audit.log({
      tenantId: targetTenantId,
      userId: user.id,
      action: 'AUTH_LOGIN_SUCCESS',
      entity: 'User',
      entityId: user.id,
      ipAddress,
      userAgent,
    });

    const sessionUser: SessionUser = {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      avatarUrl: user.avatarUrl,
      tenantId: targetTenantId,
      tenantSlug: targetTenant?.slug ?? null,
      tenantName: targetTenant?.name ?? null,
      roles,
      permissions: [],
      isSuperAdmin: user.isSuperAdmin,
    };

    return {
      user: sessionUser,
      tokens,
    };
  }

  /**
   * Register a new Tenant organization with Company Admin user
   */
  async registerTenant(input: RegisterTenantInput, ipAddress?: string, userAgent?: string) {
    const existingTenant = await this.prisma.client.tenant.findUnique({
      where: { slug: input.slug },
    });

    if (existingTenant) {
      throw new ConflictException(`Company workspace "${input.slug}" is already registered`);
    }

    const existingUser = await this.prisma.client.user.findUnique({
      where: { email: input.email.toLowerCase() },
    });

    if (existingUser) {
      throw new ConflictException(`An account with email "${input.email}" already exists`);
    }

    const hashedPassword = await argon2.hash(input.password, { type: argon2.argon2id });

    // Execute in transaction
    const result = await this.prisma.client.$transaction(async (tx) => {
      // 1. Create Tenant
      const tenant = await tx.tenant.create({
        data: {
          name: input.companyName,
          slug: input.slug,
          status: 'ACTIVE',
          plan: 'STARTER',
          timezone: 'Asia/Kolkata',
          currency: 'INR',
        },
      });

      // 2. Create User
      const user = await tx.user.create({
        data: {
          email: input.email.toLowerCase(),
          passwordHash: hashedPassword,
          firstName: input.adminFirstName,
          lastName: input.adminLastName,
          emailVerified: true,
          status: 'ACTIVE',
        },
      });

      // 3. Link Membership
      await tx.userTenantMembership.create({
        data: {
          userId: user.id,
          tenantId: tenant.id,
          status: 'ACTIVE',
        },
      });

      // 4. Assign COMPANY_ADMIN Role
      let adminRole = await tx.role.findFirst({
        where: { code: 'COMPANY_ADMIN', tenantId: null },
      });

      if (!adminRole) {
        adminRole = await tx.role.create({
          data: {
            code: 'COMPANY_ADMIN',
            name: 'Company Administrator',
            isSystem: true,
            tenantId: null,
          },
        });
      }

      await tx.userRoleMapping.create({
        data: {
          userId: user.id,
          tenantId: tenant.id,
          roleId: adminRole.id,
        },
      });

      // 5. Seed default Organisation entity
      await tx.organisation.create({
        data: {
          tenantId: tenant.id,
          name: input.companyName,
          code: 'MAIN-ORG',
          currency: 'INR',
          fiscalYearStart: 4,
        },
      });

      return { tenant, user, adminRole };
    });

    await this.audit.log({
      tenantId: result.tenant.id,
      userId: result.user.id,
      action: 'TENANT_REGISTER',
      entity: 'Tenant',
      entityId: result.tenant.id,
      details: { companyName: input.companyName, slug: input.slug },
      ipAddress,
      userAgent,
    });

    const tokens = await this.generateTokenPair({
      userId: result.user.id,
      email: result.user.email,
      tenantId: result.tenant.id,
      roles: ['COMPANY_ADMIN'],
      isSuperAdmin: false,
    });

    const sessionUser: SessionUser = {
      id: result.user.id,
      email: result.user.email,
      firstName: result.user.firstName,
      lastName: result.user.lastName,
      avatarUrl: null,
      tenantId: result.tenant.id,
      tenantSlug: result.tenant.slug,
      tenantName: result.tenant.name,
      roles: ['COMPANY_ADMIN'],
      permissions: [],
      isSuperAdmin: false,
    };

    return { user: sessionUser, tokens };
  }

  /**
   * Refresh token rotation with reuse detection
   */
  async rotateRefreshToken(rawRefreshToken: string, ipAddress?: string, userAgent?: string) {
    const tokenHash = this.hashToken(rawRefreshToken);

    const existingToken = await this.prisma.client.refreshToken.findUnique({
      where: { tokenHash },
      include: {
        user: {
          include: {
            memberships: { include: { tenant: true } },
            userRoles: { include: { role: true } },
          },
        },
      },
    });

    if (!existingToken) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    // Token reuse attack detection: If already revoked, invalidate entire token family!
    if (existingToken.isRevoked) {
      await this.prisma.client.refreshToken.updateMany({
        where: { family: existingToken.family },
        data: { isRevoked: true },
      });

      await this.audit.log({
        tenantId: existingToken.tenantId,
        userId: existingToken.userId,
        action: 'SECURITY_TOKEN_REUSE_DETECTED',
        entity: 'RefreshToken',
        entityId: existingToken.id,
        details: { family: existingToken.family },
        ipAddress,
        userAgent,
      });

      throw new UnauthorizedException('Token reuse detected. All sessions revoked for security.');
    }

    if (new Date() > existingToken.expiresAt) {
      throw new UnauthorizedException('Refresh token has expired');
    }

    // Revoke old token
    await this.prisma.client.refreshToken.update({
      where: { id: existingToken.id },
      data: { isRevoked: true },
    });

    const user = existingToken.user;
    const roles = user.userRoles
      .filter((ur) => !ur.tenantId || ur.tenantId === existingToken.tenantId)
      .map((ur) => ur.role.code);

    if (user.isSuperAdmin && !roles.includes('SUPER_ADMIN')) {
      roles.push('SUPER_ADMIN');
    }

    // Issue new pair continuing the token family
    const tokens = await this.generateTokenPair(
      {
        userId: user.id,
        email: user.email,
        tenantId: existingToken.tenantId,
        roles,
        isSuperAdmin: user.isSuperAdmin,
      },
      existingToken.family,
    );

    return tokens;
  }

  /**
   * Logout user and revoke tokens
   */
  async logout(rawRefreshToken?: string, userId?: string) {
    if (rawRefreshToken) {
      const tokenHash = this.hashToken(rawRefreshToken);
      await this.prisma.client.refreshToken.updateMany({
        where: { tokenHash },
        data: { isRevoked: true },
      });
    }

    if (userId) {
      await this.audit.log({
        userId,
        action: 'AUTH_LOGOUT',
        entity: 'User',
        entityId: userId,
      });
    }

    return { message: 'Logged out successfully' };
  }

  /**
   * Helper to generate access & refresh token pair
   */
  private async generateTokenPair(
    payload: {
      userId: string;
      email: string;
      tenantId?: string | null;
      roles: string[];
      isSuperAdmin?: boolean;
    },
    existingFamily?: string,
  ) {
    const jwtPayload: JwtPayload = {
      sub: payload.userId,
      email: payload.email,
      tenantId: payload.tenantId ?? undefined,
      roles: payload.roles,
      isSuperAdmin: payload.isSuperAdmin,
    };

    const accessToken = this.jwtService.sign(jwtPayload, {
      secret: process.env.JWT_ACCESS_SECRET || 'super_secret_jwt_access_key_change_in_production_min_32_chars',
      expiresIn: (process.env.JWT_ACCESS_EXPIRES_IN || '15m') as any,
    });

    const rawRefreshToken = crypto.randomBytes(40).toString('hex');
    const tokenHash = this.hashToken(rawRefreshToken);
    const family = existingFamily || crypto.randomUUID();

    // 7 days expiration
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.client.refreshToken.create({
      data: {
        userId: payload.userId,
        tenantId: payload.tenantId ?? null,
        tokenHash,
        family,
        expiresAt,
      },
    });

    return {
      accessToken,
      refreshToken: rawRefreshToken,
    };
  }

  private hashToken(token: string): string {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}
