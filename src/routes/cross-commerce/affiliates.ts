import { and, asc, count, desc, eq, ilike, inArray, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  affiliateConversions,
  affiliateEnrollments,
  affiliateLinks,
  affiliatePayouts,
  affiliatePrograms,
  affiliates,
  merchants,
} from '../../db/schema';
import { writeAuditLog } from '../../lib/audit';
import type { AppEnv } from '../../lib/app-env';
import { ApiError } from '../../lib/errors';
import { getPagination, ok, paginated } from '../../lib/http';
import { generateCode } from '../../lib/slug';
import { validate } from '../../lib/validator';
import { requirePermission } from '../../middleware/auth';
import { getClientIp } from '../../services/auth';
import {
  assertCrossAccess,
  calculateCommission,
  crossMerchantScopeCondition,
  dateOnlySchema,
  getAffiliate,
  getConversion,
  getEnrollment,
  getLink,
  getPayout,
  getProgram,
  numericSchema,
  percentageSchema,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const programStatusSchema = z.enum(['draft', 'active', 'paused', 'ended']);
const commissionTypeSchema = z.enum(['percentage', 'fixed', 'tiered']);
const affiliateTypeSchema = z.enum(['individual', 'business', 'creator', 'partner']);
const affiliateStatusSchema = z.enum(['pending', 'active', 'suspended', 'rejected']);
const enrollmentStatusSchema = z.enum(['pending', 'approved', 'rejected', 'inactive']);
const linkStatusSchema = z.enum(['active', 'inactive']);
const targetTypeSchema = z.enum(['product', 'storefront', 'bundle', 'merchant']);
const conversionStatusSchema = z.enum(['pending', 'approved', 'rejected', 'paid']);
const payoutStatusSchema = z.enum(['requested', 'processing', 'paid', 'rejected']);

/* ------------------------------ Programs ------------------------------ */

const programListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  status: programStatusSchema.optional(),
});
const programCreateSchema = z.object({
  merchantId: z.uuid(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  description: z.string().trim().max(4000).optional(),
  commissionType: commissionTypeSchema.default('percentage'),
  commissionRate: percentageSchema.default('0'),
  fixedCommission: numericSchema.default('0'),
  cookieDays: z.coerce.number().int().min(1).max(365).default(30),
  minPayout: numericSchema.default('0'),
  status: programStatusSchema.default('draft'),
  startsAt: dateOnlySchema.optional(),
  endsAt: dateOnlySchema.optional(),
  terms: z.string().trim().max(8000).optional(),
});
const programUpdateSchema = programCreateSchema.omit({ merchantId: true }).partial();

const affiliateListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  type: affiliateTypeSchema.optional(),
  status: affiliateStatusSchema.optional(),
});
const affiliateCreateSchema = z.object({
  userId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  email: z.email().max(255).optional(),
  phone: z.string().trim().max(32).optional(),
  type: affiliateTypeSchema.default('individual'),
  status: affiliateStatusSchema.default('pending'),
  payoutMethod: z.string().trim().max(64).optional(),
  payoutDetails: z.record(z.string(), z.unknown()).optional(),
  notes: z.string().trim().max(2000).optional(),
});
const affiliateUpdateSchema = affiliateCreateSchema.partial();

const enrollmentListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  merchantId: z.uuid().optional(),
  programId: z.uuid().optional(),
  affiliateId: z.uuid().optional(),
  status: enrollmentStatusSchema.optional(),
});
const enrollmentCreateSchema = z.object({
  merchantId: z.uuid(),
  programId: z.uuid(),
  affiliateId: z.uuid(),
  code: codeSchema.optional(),
  status: enrollmentStatusSchema.default('pending'),
});

const linkListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  merchantId: z.uuid().optional(),
  programId: z.uuid().optional(),
  affiliateId: z.uuid().optional(),
  status: linkStatusSchema.optional(),
});
const linkCreateSchema = z.object({
  enrollmentId: z.uuid(),
  code: codeSchema.optional(),
  targetType: targetTypeSchema.default('product'),
  targetId: z.uuid().optional(),
  url: z.string().trim().max(1024).optional(),
  status: linkStatusSchema.default('active'),
});
const linkUpdateSchema = z.object({
  targetType: targetTypeSchema.optional(),
  targetId: z.uuid().optional().nullable(),
  url: z.string().trim().max(1024).optional().nullable(),
  status: linkStatusSchema.optional(),
});

const conversionListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  merchantId: z.uuid().optional(),
  affiliateId: z.uuid().optional(),
  programId: z.uuid().optional(),
  status: conversionStatusSchema.optional(),
});
const conversionCreateSchema = z.object({
  linkId: z.uuid(),
  orderId: z.uuid().optional(),
  orderAmount: numericSchema,
  currency: z.string().trim().length(3).default('IDR'),
  status: conversionStatusSchema.default('pending'),
});
const conversionUpdateSchema = z.object({
  orderAmount: numericSchema.optional(),
  status: conversionStatusSchema.optional(),
});

const payoutListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  merchantId: z.uuid().optional(),
  affiliateId: z.uuid().optional(),
  status: payoutStatusSchema.optional(),
});
const payoutCreateSchema = z.object({
  merchantId: z.uuid(),
  affiliateId: z.uuid(),
  amount: numericSchema.optional(),
  currency: z.string().trim().length(3).default('IDR'),
  method: z.string().trim().max(64).optional(),
  notes: z.string().trim().max(2000).optional(),
});
const payoutUpdateSchema = z.object({
  amount: numericSchema.optional(),
  method: z.string().trim().max(64).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export const crossAffiliateRoutes = new Hono<AppEnv>();

/* ------------------------------- Programs ----------------------------- */

crossAffiliateRoutes.get(
  '/programs',
  requirePermission('cross_commerce:read'),
  validate('query', programListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = crossMerchantScopeCondition(user, permissions, affiliatePrograms.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(affiliatePrograms.merchantId, query.merchantId));
    if (query.status) conditions.push(eq(affiliatePrograms.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(affiliatePrograms.code, term),
          ilike(affiliatePrograms.name, term),
          ilike(affiliatePrograms.description, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: affiliatePrograms.id,
          merchantId: affiliatePrograms.merchantId,
          merchantName: merchants.businessName,
          code: affiliatePrograms.code,
          name: affiliatePrograms.name,
          description: affiliatePrograms.description,
          commissionType: affiliatePrograms.commissionType,
          commissionRate: affiliatePrograms.commissionRate,
          fixedCommission: affiliatePrograms.fixedCommission,
          cookieDays: affiliatePrograms.cookieDays,
          minPayout: affiliatePrograms.minPayout,
          status: affiliatePrograms.status,
          startsAt: affiliatePrograms.startsAt,
          endsAt: affiliatePrograms.endsAt,
          createdAt: affiliatePrograms.createdAt,
        })
        .from(affiliatePrograms)
        .innerJoin(merchants, eq(merchants.id, affiliatePrograms.merchantId))
        .where(where)
        .orderBy(desc(affiliatePrograms.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(affiliatePrograms)
        .innerJoin(merchants, eq(merchants.id, affiliatePrograms.merchantId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossAffiliateRoutes.post(
  '/programs',
  requirePermission('cross_commerce:write'),
  validate('json', programCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertCrossAccess(body.merchantId, user, permissions, { manage: true });
    if (body.startsAt && body.endsAt && body.startsAt > body.endsAt) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }
    const code = body.code ?? generateCode('AFP');
    const [existing] = await db
      .select({ id: affiliatePrograms.id })
      .from(affiliatePrograms)
      .where(
        and(eq(affiliatePrograms.merchantId, body.merchantId), eq(affiliatePrograms.code, code)),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode program afiliasi sudah digunakan');

    const [created] = await db
      .insert(affiliatePrograms)
      .values({
        merchantId: body.merchantId,
        code,
        name: body.name,
        description: body.description ?? null,
        commissionType: body.commissionType,
        commissionRate: body.commissionRate,
        fixedCommission: body.fixedCommission,
        cookieDays: body.cookieDays,
        minPayout: body.minPayout,
        status: body.status,
        startsAt: body.startsAt ?? null,
        endsAt: body.endsAt ?? null,
        terms: body.terms ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.program.create',
      entityType: 'affiliate_program',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossAffiliateRoutes.get(
  '/programs/:id',
  requirePermission('cross_commerce:read'),
  async (c) => {
    const program = await getProgram(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, program);
  },
);

crossAffiliateRoutes.patch(
  '/programs/:id',
  requirePermission('cross_commerce:write'),
  validate('json', programUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const program = await getProgram(c.req.param('id'), user, permissions, { manage: true });
    const startsAt = body.startsAt ?? program.startsAt;
    const endsAt = body.endsAt ?? program.endsAt;
    if (startsAt && endsAt && startsAt > endsAt) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }
    if (body.code && body.code !== program.code) {
      const [existing] = await db
        .select({ id: affiliatePrograms.id })
        .from(affiliatePrograms)
        .where(
          and(
            eq(affiliatePrograms.merchantId, program.merchantId),
            eq(affiliatePrograms.code, body.code),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode program afiliasi sudah digunakan');
    }
    const [updated] = await db
      .update(affiliatePrograms)
      .set(body)
      .where(eq(affiliatePrograms.id, program.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.program.update',
      entityType: 'affiliate_program',
      entityId: program.id,
      oldValues: { code: program.code, status: program.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

crossAffiliateRoutes.delete(
  '/programs/:id',
  requirePermission('cross_commerce:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const program = await getProgram(c.req.param('id'), user, permissions, { manage: true });
    await db.delete(affiliatePrograms).where(eq(affiliatePrograms.id, program.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.program.delete',
      entityType: 'affiliate_program',
      entityId: program.id,
      oldValues: { code: program.code, name: program.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: program.id, deleted: true });
  },
);

/* ------------------------------ Affiliates ---------------------------- */

crossAffiliateRoutes.get(
  '/affiliates',
  requirePermission('cross_commerce:read'),
  validate('query', affiliateListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(affiliates.deletedAt)];
    if (query.type) conditions.push(eq(affiliates.type, query.type));
    if (query.status) conditions.push(eq(affiliates.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(affiliates.code, term),
          ilike(affiliates.name, term),
          ilike(affiliates.email, term),
          ilike(affiliates.phone, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select()
        .from(affiliates)
        .where(where)
        .orderBy(desc(affiliates.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(affiliates).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossAffiliateRoutes.post(
  '/affiliates',
  requirePermission('cross_commerce:write'),
  validate('json', affiliateCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const code = body.code ?? generateCode('AFL');
    const [existing] = await db
      .select({ id: affiliates.id })
      .from(affiliates)
      .where(and(eq(affiliates.code, code), isNull(affiliates.deletedAt)))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode afiliasi sudah digunakan');

    const [created] = await db
      .insert(affiliates)
      .values({
        userId: body.userId ?? null,
        code,
        name: body.name,
        email: body.email ?? null,
        phone: body.phone ?? null,
        type: body.type,
        status: body.status,
        payoutMethod: body.payoutMethod ?? null,
        payoutDetails: body.payoutDetails ?? null,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.affiliate.create',
      entityType: 'affiliate',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossAffiliateRoutes.get(
  '/affiliates/:id',
  requirePermission('cross_commerce:read'),
  async (c) => {
    const affiliate = await getAffiliate(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, affiliate);
  },
);

crossAffiliateRoutes.patch(
  '/affiliates/:id',
  requirePermission('cross_commerce:write'),
  validate('json', affiliateUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const affiliate = await getAffiliate(
      c.req.param('id'),
      user,
      c.get('permissions'),
    );
    if (body.code && body.code !== affiliate.code) {
      const [existing] = await db
        .select({ id: affiliates.id })
        .from(affiliates)
        .where(and(eq(affiliates.code, body.code), isNull(affiliates.deletedAt)))
        .limit(1);
      if (existing) throw ApiError.conflict('Kode afiliasi sudah digunakan');
    }
    const [updated] = await db
      .update(affiliates)
      .set(body)
      .where(eq(affiliates.id, affiliate.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.affiliate.update',
      entityType: 'affiliate',
      entityId: affiliate.id,
      oldValues: { code: affiliate.code, status: affiliate.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

crossAffiliateRoutes.delete(
  '/affiliates/:id',
  requirePermission('cross_commerce:manage'),
  async (c) => {
    const user = c.get('user');
    const affiliate = await getAffiliate(
      c.req.param('id'),
      user,
      c.get('permissions'),
    );
    await db
      .update(affiliates)
      .set({ deletedAt: new Date(), status: 'suspended' })
      .where(eq(affiliates.id, affiliate.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.affiliate.delete',
      entityType: 'affiliate',
      entityId: affiliate.id,
      oldValues: { code: affiliate.code, name: affiliate.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: affiliate.id, deleted: true });
  },
);

/* ----------------------------- Enrollments ---------------------------- */

crossAffiliateRoutes.get(
  '/enrollments',
  requirePermission('cross_commerce:read'),
  validate('query', enrollmentListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = crossMerchantScopeCondition(
      user,
      permissions,
      affiliateEnrollments.merchantId,
    );
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(affiliateEnrollments.merchantId, query.merchantId));
    if (query.programId) conditions.push(eq(affiliateEnrollments.programId, query.programId));
    if (query.affiliateId) {
      conditions.push(eq(affiliateEnrollments.affiliateId, query.affiliateId));
    }
    if (query.status) conditions.push(eq(affiliateEnrollments.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: affiliateEnrollments.id,
          merchantId: affiliateEnrollments.merchantId,
          merchantName: merchants.businessName,
          programId: affiliateEnrollments.programId,
          programName: affiliatePrograms.name,
          affiliateId: affiliateEnrollments.affiliateId,
          affiliateName: affiliates.name,
          affiliateCode: affiliates.code,
          code: affiliateEnrollments.code,
          status: affiliateEnrollments.status,
          approvedAt: affiliateEnrollments.approvedAt,
          createdAt: affiliateEnrollments.createdAt,
        })
        .from(affiliateEnrollments)
        .innerJoin(merchants, eq(merchants.id, affiliateEnrollments.merchantId))
        .innerJoin(affiliatePrograms, eq(affiliatePrograms.id, affiliateEnrollments.programId))
        .innerJoin(affiliates, eq(affiliates.id, affiliateEnrollments.affiliateId))
        .where(where)
        .orderBy(desc(affiliateEnrollments.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(affiliateEnrollments)
        .innerJoin(affiliatePrograms, eq(affiliatePrograms.id, affiliateEnrollments.programId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossAffiliateRoutes.post(
  '/enrollments',
  requirePermission('cross_commerce:write'),
  validate('json', enrollmentCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertCrossAccess(body.merchantId, user, permissions, { manage: true });
    const program = await getProgram(body.programId, user, permissions);
    if (program.merchantId !== body.merchantId) {
      throw ApiError.badRequest('Program bukan milik merchant ini');
    }
    await getAffiliate(body.affiliateId, user, permissions);
    const [existing] = await db
      .select({ id: affiliateEnrollments.id })
      .from(affiliateEnrollments)
      .where(
        and(
          eq(affiliateEnrollments.programId, body.programId),
          eq(affiliateEnrollments.affiliateId, body.affiliateId),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Afiliasi sudah terdaftar pada program ini');

    const [created] = await db
      .insert(affiliateEnrollments)
      .values({
        merchantId: body.merchantId,
        programId: body.programId,
        affiliateId: body.affiliateId,
        code: body.code ?? generateCode('ENR'),
        status: body.status,
        approvedAt: body.status === 'approved' ? new Date() : null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.enrollment.create',
      entityType: 'affiliate_enrollment',
      entityId: created!.id,
      newValues: { code: created!.code, programId: created!.programId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

const ENROLLMENT_ACTIONS: Record<string, string> = {
  approve: 'approved',
  reject: 'rejected',
  deactivate: 'inactive',
};

crossAffiliateRoutes.post(
  '/enrollments/:id/:action',
  requirePermission('cross_commerce:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = ENROLLMENT_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi pendaftaran tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const enrollment = await getEnrollment(
      c.req.param('id'),
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(affiliateEnrollments)
      .set({
        status: status as never,
        approvedAt: status === 'approved' ? new Date() : enrollment.approvedAt,
      })
      .where(eq(affiliateEnrollments.id, enrollment.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `cross_commerce.enrollment.${action}`,
      entityType: 'affiliate_enrollment',
      entityId: enrollment.id,
      oldValues: { status: enrollment.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* -------------------------------- Links ------------------------------- */

crossAffiliateRoutes.get(
  '/links',
  requirePermission('cross_commerce:read'),
  validate('query', linkListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = crossMerchantScopeCondition(user, permissions, affiliateLinks.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(affiliateLinks.merchantId, query.merchantId));
    if (query.programId) conditions.push(eq(affiliateLinks.programId, query.programId));
    if (query.affiliateId) conditions.push(eq(affiliateLinks.affiliateId, query.affiliateId));
    if (query.status) conditions.push(eq(affiliateLinks.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: affiliateLinks.id,
          merchantId: affiliateLinks.merchantId,
          programId: affiliateLinks.programId,
          programName: affiliatePrograms.name,
          affiliateId: affiliateLinks.affiliateId,
          affiliateName: affiliates.name,
          code: affiliateLinks.code,
          targetType: affiliateLinks.targetType,
          targetId: affiliateLinks.targetId,
          url: affiliateLinks.url,
          clickCount: affiliateLinks.clickCount,
          conversionCount: affiliateLinks.conversionCount,
          status: affiliateLinks.status,
          createdAt: affiliateLinks.createdAt,
        })
        .from(affiliateLinks)
        .innerJoin(affiliatePrograms, eq(affiliatePrograms.id, affiliateLinks.programId))
        .innerJoin(affiliates, eq(affiliates.id, affiliateLinks.affiliateId))
        .where(where)
        .orderBy(desc(affiliateLinks.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(affiliateLinks)
        .innerJoin(affiliatePrograms, eq(affiliatePrograms.id, affiliateLinks.programId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossAffiliateRoutes.post(
  '/links',
  requirePermission('cross_commerce:write'),
  validate('json', linkCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const enrollment = await getEnrollment(
      body.enrollmentId,
      user,
      permissions,
      { manage: true },
    );
    if (enrollment.status !== 'approved') {
      throw ApiError.conflict('Pendaftaran afiliasi belum disetujui');
    }
    const code = body.code ?? generateCode('LNK');
    const [existing] = await db
      .select({ id: affiliateLinks.id })
      .from(affiliateLinks)
      .where(eq(affiliateLinks.code, code))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode tautan afiliasi sudah digunakan');

    const [created] = await db
      .insert(affiliateLinks)
      .values({
        merchantId: enrollment.merchantId,
        enrollmentId: enrollment.id,
        programId: enrollment.programId,
        affiliateId: enrollment.affiliateId,
        code,
        targetType: body.targetType,
        targetId: body.targetId ?? null,
        url: body.url ?? null,
        status: body.status,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.link.create',
      entityType: 'affiliate_link',
      entityId: created!.id,
      newValues: { code: created!.code, targetType: created!.targetType },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossAffiliateRoutes.patch(
  '/links/:id',
  requirePermission('cross_commerce:write'),
  validate('json', linkUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const link = await getLink(c.req.param('id'), user, permissions, { manage: true });
    const [updated] = await db
      .update(affiliateLinks)
      .set(body)
      .where(eq(affiliateLinks.id, link.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.link.update',
      entityType: 'affiliate_link',
      entityId: link.id,
      oldValues: { status: link.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

crossAffiliateRoutes.post(
  '/links/:id/click',
  requirePermission('cross_commerce:write'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const link = await getLink(c.req.param('id'), user, permissions);
    if (link.status !== 'active') throw ApiError.conflict('Tautan afiliasi tidak aktif');
    const [updated] = await db
      .update(affiliateLinks)
      .set({ clickCount: link.clickCount + 1 })
      .where(eq(affiliateLinks.id, link.id))
      .returning();
    return ok(c, updated!);
  },
);

/* ----------------------------- Conversions ---------------------------- */

crossAffiliateRoutes.get(
  '/conversions',
  requirePermission('cross_commerce:read'),
  validate('query', conversionListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = crossMerchantScopeCondition(
      user,
      permissions,
      affiliateConversions.merchantId,
    );
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(affiliateConversions.merchantId, query.merchantId));
    if (query.affiliateId) {
      conditions.push(eq(affiliateConversions.affiliateId, query.affiliateId));
    }
    if (query.programId) conditions.push(eq(affiliateConversions.programId, query.programId));
    if (query.status) conditions.push(eq(affiliateConversions.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: affiliateConversions.id,
          merchantId: affiliateConversions.merchantId,
          programId: affiliateConversions.programId,
          programName: affiliatePrograms.name,
          affiliateId: affiliateConversions.affiliateId,
          affiliateName: affiliates.name,
          linkId: affiliateConversions.linkId,
          linkCode: affiliateLinks.code,
          orderId: affiliateConversions.orderId,
          orderAmount: affiliateConversions.orderAmount,
          commissionAmount: affiliateConversions.commissionAmount,
          currency: affiliateConversions.currency,
          status: affiliateConversions.status,
          createdAt: affiliateConversions.createdAt,
        })
        .from(affiliateConversions)
        .innerJoin(affiliatePrograms, eq(affiliatePrograms.id, affiliateConversions.programId))
        .innerJoin(affiliates, eq(affiliates.id, affiliateConversions.affiliateId))
        .innerJoin(affiliateLinks, eq(affiliateLinks.id, affiliateConversions.linkId))
        .where(where)
        .orderBy(desc(affiliateConversions.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(affiliateConversions)
        .innerJoin(affiliatePrograms, eq(affiliatePrograms.id, affiliateConversions.programId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossAffiliateRoutes.post(
  '/conversions',
  requirePermission('cross_commerce:write'),
  validate('json', conversionCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const link = await getLink(body.linkId, user, permissions, { manage: true });
    const program = await getProgram(link.programId, user, permissions);
    const commission = calculateCommission(program, Number(body.orderAmount));

    const [created] = await db
      .insert(affiliateConversions)
      .values({
        merchantId: link.merchantId,
        linkId: link.id,
        programId: link.programId,
        affiliateId: link.affiliateId,
        orderId: body.orderId ?? null,
        orderAmount: body.orderAmount,
        commissionAmount: commission,
        currency: body.currency,
        status: body.status,
        approvedAt: body.status === 'approved' ? new Date() : null,
      })
      .returning();
    await db
      .update(affiliateLinks)
      .set({ conversionCount: link.conversionCount + 1 })
      .where(eq(affiliateLinks.id, link.id));

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.conversion.create',
      entityType: 'affiliate_conversion',
      entityId: created!.id,
      newValues: { orderAmount: created!.orderAmount, commissionAmount: created!.commissionAmount },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossAffiliateRoutes.patch(
  '/conversions/:id',
  requirePermission('cross_commerce:write'),
  validate('json', conversionUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conversion = await getConversion(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const program = await getProgram(conversion.programId, user, permissions);
    const orderAmount = body.orderAmount ?? conversion.orderAmount;
    const [updated] = await db
      .update(affiliateConversions)
      .set({
        ...body,
        commissionAmount:
          body.orderAmount !== undefined
            ? calculateCommission(program, Number(orderAmount))
            : conversion.commissionAmount,
        approvedAt:
          body.status === 'approved' && !conversion.approvedAt
            ? new Date()
            : conversion.approvedAt,
      })
      .where(eq(affiliateConversions.id, conversion.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.conversion.update',
      entityType: 'affiliate_conversion',
      entityId: conversion.id,
      oldValues: { status: conversion.status, commissionAmount: conversion.commissionAmount },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const CONVERSION_ACTIONS: Record<string, string> = {
  approve: 'approved',
  reject: 'rejected',
  pay: 'paid',
};

crossAffiliateRoutes.post(
  '/conversions/:id/:action',
  requirePermission('cross_commerce:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = CONVERSION_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi konversi tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conversion = await getConversion(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const allowed: Record<string, string[]> = {
      approved: ['pending'],
      rejected: ['pending', 'approved'],
      paid: ['approved'],
    };
    if (!allowed[status]?.includes(conversion.status)) {
      throw ApiError.conflict(`Konversi tidak dapat diubah ke status ${status}`);
    }
    const [updated] = await db
      .update(affiliateConversions)
      .set({
        status: status as never,
        approvedAt:
          status === 'approved' && !conversion.approvedAt ? new Date() : conversion.approvedAt,
        paidAt: status === 'paid' ? new Date() : conversion.paidAt,
      })
      .where(eq(affiliateConversions.id, conversion.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `cross_commerce.conversion.${action}`,
      entityType: 'affiliate_conversion',
      entityId: conversion.id,
      oldValues: { status: conversion.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------- Payouts ------------------------------ */

crossAffiliateRoutes.get(
  '/payouts',
  requirePermission('cross_commerce:read'),
  validate('query', payoutListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = crossMerchantScopeCondition(user, permissions, affiliatePayouts.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(affiliatePayouts.merchantId, query.merchantId));
    if (query.affiliateId) conditions.push(eq(affiliatePayouts.affiliateId, query.affiliateId));
    if (query.status) conditions.push(eq(affiliatePayouts.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: affiliatePayouts.id,
          merchantId: affiliatePayouts.merchantId,
          merchantName: merchants.businessName,
          affiliateId: affiliatePayouts.affiliateId,
          affiliateName: affiliates.name,
          payoutNumber: affiliatePayouts.payoutNumber,
          amount: affiliatePayouts.amount,
          currency: affiliatePayouts.currency,
          method: affiliatePayouts.method,
          status: affiliatePayouts.status,
          requestedAt: affiliatePayouts.requestedAt,
          processedAt: affiliatePayouts.processedAt,
          notes: affiliatePayouts.notes,
        })
        .from(affiliatePayouts)
        .innerJoin(merchants, eq(merchants.id, affiliatePayouts.merchantId))
        .innerJoin(affiliates, eq(affiliates.id, affiliatePayouts.affiliateId))
        .where(where)
        .orderBy(desc(affiliatePayouts.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(affiliatePayouts)
        .innerJoin(affiliates, eq(affiliates.id, affiliatePayouts.affiliateId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossAffiliateRoutes.post(
  '/payouts',
  requirePermission('cross_commerce:write'),
  validate('json', payoutCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertCrossAccess(body.merchantId, user, permissions, { manage: true });
    await getAffiliate(body.affiliateId, user, permissions);

    let amount = body.amount;
    if (amount === undefined) {
      const approved = await db
        .select({ commissionAmount: affiliateConversions.commissionAmount })
        .from(affiliateConversions)
        .where(
          and(
            eq(affiliateConversions.merchantId, body.merchantId),
            eq(affiliateConversions.affiliateId, body.affiliateId),
            eq(affiliateConversions.status, 'approved'),
          ),
        );
      amount = approved
        .reduce((total, row) => total + Number(row.commissionAmount), 0)
        .toFixed(2);
    }

    const [created] = await db
      .insert(affiliatePayouts)
      .values({
        merchantId: body.merchantId,
        affiliateId: body.affiliateId,
        payoutNumber: generateCode('APO'),
        amount,
        currency: body.currency,
        method: body.method ?? null,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.payout.create',
      entityType: 'affiliate_payout',
      entityId: created!.id,
      newValues: { payoutNumber: created!.payoutNumber, amount: created!.amount },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossAffiliateRoutes.patch(
  '/payouts/:id',
  requirePermission('cross_commerce:write'),
  validate('json', payoutUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const payout = await getPayout(c.req.param('id'), user, permissions, { manage: true });
    if (payout.status === 'paid' && body.amount !== undefined) {
      throw ApiError.conflict('Pembayaran yang sudah selesai tidak dapat diubah nominalnya');
    }
    const [updated] = await db
      .update(affiliatePayouts)
      .set(body)
      .where(eq(affiliatePayouts.id, payout.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.payout.update',
      entityType: 'affiliate_payout',
      entityId: payout.id,
      oldValues: { amount: payout.amount, status: payout.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const PAYOUT_ACTIONS: Record<string, string> = {
  process: 'processing',
  pay: 'paid',
  reject: 'rejected',
};

crossAffiliateRoutes.post(
  '/payouts/:id/:action',
  requirePermission('cross_commerce:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = PAYOUT_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi pembayaran tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const payout = await getPayout(c.req.param('id'), user, permissions, { manage: true });
    const allowed: Record<string, string[]> = {
      processing: ['requested'],
      paid: ['requested', 'processing'],
      rejected: ['requested', 'processing'],
    };
    if (!allowed[status]?.includes(payout.status)) {
      throw ApiError.conflict(`Pembayaran tidak dapat diubah ke status ${status}`);
    }
    const [updated] = await db
      .update(affiliatePayouts)
      .set({
        status: status as never,
        processedAt: status === 'paid' ? new Date() : payout.processedAt,
      })
      .where(eq(affiliatePayouts.id, payout.id))
      .returning();

    if (status === 'paid') {
      const approved = await db
        .select({ id: affiliateConversions.id })
        .from(affiliateConversions)
        .where(
          and(
            eq(affiliateConversions.merchantId, payout.merchantId),
            eq(affiliateConversions.affiliateId, payout.affiliateId),
            eq(affiliateConversions.status, 'approved'),
          ),
        );
      if (approved.length) {
        await db
          .update(affiliateConversions)
          .set({ status: 'paid', paidAt: new Date() })
          .where(
            inArray(
              affiliateConversions.id,
              approved.map((row) => row.id),
            ),
          );
      }
    }

    await writeAuditLog({
      actorUserId: user.id,
      action: `cross_commerce.payout.${action}`,
      entityType: 'affiliate_payout',
      entityId: payout.id,
      oldValues: { status: payout.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);
