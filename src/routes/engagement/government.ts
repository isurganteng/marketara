import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  businessLicenses,
  governmentAgencies,
  governmentPrograms,
  markets,
  merchants,
  programApplications,
  regulatoryReports,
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
  assertEngagementAccess,
  engagementScopeCondition,
  getAgency,
  getApplication,
  getLicense,
  getProgram,
  getReport,
  numericSchema,
  dateOnlySchema,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const agencyLevelSchema = z.enum(['national', 'provincial', 'city', 'district']);
const programTypeSchema = z.enum([
  'subsidy',
  'training',
  'grant',
  'licensing',
  'certification',
  'other',
]);
const programStatusSchema = z.enum(['draft', 'open', 'closed', 'archived']);
const applicationStatusSchema = z.enum([
  'draft',
  'submitted',
  'under_review',
  'approved',
  'rejected',
  'disbursed',
]);
const reportTypeSchema = z.enum(['tax', 'permit', 'occupancy', 'food_safety', 'environment', 'other']);
const reportStatusSchema = z.enum(['draft', 'submitted', 'accepted', 'rejected']);
const licenseStatusSchema = z.enum(['active', 'expiring', 'expired', 'revoked']);

const agencyListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  level: agencyLevelSchema.optional(),
  sector: z.string().trim().max(120).optional(),
  isActive: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
});
const agencyCreateSchema = z.object({
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  level: agencyLevelSchema.default('city'),
  sector: z.string().trim().max(120).optional(),
  description: z.string().trim().max(4000).optional(),
  contactEmail: z.email().max(255).optional(),
  contactPhone: z.string().trim().max(32).optional(),
  website: z.string().trim().max(512).optional(),
  address: z.string().trim().max(2000).optional(),
  isActive: z.boolean().default(true),
});
const agencyUpdateSchema = agencyCreateSchema.partial();

const programListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  agencyId: z.uuid().optional(),
  type: programTypeSchema.optional(),
  status: programStatusSchema.optional(),
});
const programCreateSchema = z.object({
  agencyId: z.uuid(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  description: z.string().trim().max(4000).optional(),
  programType: programTypeSchema.default('subsidy'),
  budget: numericSchema.default('0'),
  currency: z.string().trim().length(3).default('IDR'),
  quota: z.coerce.number().int().min(1).max(1000000).optional(),
  openAt: dateOnlySchema.optional(),
  closeAt: dateOnlySchema.optional(),
  status: programStatusSchema.default('draft'),
  requirements: z.array(z.string().trim().max(255)).max(100).default([]),
});
const programUpdateSchema = programCreateSchema.omit({ agencyId: true }).partial();

const applicationListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  programId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  status: applicationStatusSchema.optional(),
});
const applicationCreateSchema = z.object({
  programId: z.uuid(),
  merchantId: z.uuid(),
  status: applicationStatusSchema.default('draft'),
  approvedAmount: numericSchema.optional(),
  reviewerNotes: z.string().trim().max(4000).optional(),
  documents: z.array(z.record(z.string(), z.unknown())).max(50).default([]),
});
const applicationUpdateSchema = z.object({
  status: applicationStatusSchema.optional(),
  approvedAmount: numericSchema.optional().nullable(),
  reviewerNotes: z.string().trim().max(4000).optional().nullable(),
  documents: z.array(z.record(z.string(), z.unknown())).max(50).optional(),
});

const reportListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  agencyId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  type: reportTypeSchema.optional(),
  status: reportStatusSchema.optional(),
});
const reportCreateSchema = z.object({
  agencyId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  reportType: reportTypeSchema.default('other'),
  periodStart: dateOnlySchema.optional(),
  periodEnd: dateOnlySchema.optional(),
  status: reportStatusSchema.default('draft'),
  notes: z.string().trim().max(4000).optional(),
  attachments: z.array(z.record(z.string(), z.unknown())).max(50).default([]),
});
const reportUpdateSchema = reportCreateSchema
  .omit({ merchantId: true, marketId: true })
  .partial();

const licenseListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  agencyId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  status: licenseStatusSchema.optional(),
});
const licenseCreateSchema = z.object({
  agencyId: z.uuid().optional(),
  merchantId: z.uuid(),
  licenseNumber: z.string().trim().min(2).max(128),
  licenseType: z.string().trim().min(2).max(120),
  issuedAt: dateOnlySchema.optional(),
  expiresAt: dateOnlySchema.optional(),
  status: licenseStatusSchema.default('active'),
  documentUrl: z.string().trim().max(512).optional(),
  notes: z.string().trim().max(2000).optional(),
});
const licenseUpdateSchema = licenseCreateSchema.omit({ merchantId: true }).partial();

export const governmentRoutes = new Hono<AppEnv>();

/* ------------------------------- Agencies ----------------------------- */

governmentRoutes.get(
  '/agencies',
  requirePermission('government:read'),
  validate('query', agencyListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(governmentAgencies.deletedAt)];
    if (query.level) conditions.push(eq(governmentAgencies.level, query.level));
    if (query.sector) conditions.push(eq(governmentAgencies.sector, query.sector));
    if (query.isActive !== undefined) {
      conditions.push(eq(governmentAgencies.isActive, query.isActive));
    }
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(governmentAgencies.code, term),
          ilike(governmentAgencies.name, term),
          ilike(governmentAgencies.sector, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select()
        .from(governmentAgencies)
        .where(where)
        .orderBy(asc(governmentAgencies.name))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(governmentAgencies).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

governmentRoutes.post(
  '/agencies',
  requirePermission('government:write'),
  validate('json', agencyCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const code = body.code ?? generateCode('AGN');
    const [existing] = await db
      .select({ id: governmentAgencies.id })
      .from(governmentAgencies)
      .where(and(eq(governmentAgencies.code, code), isNull(governmentAgencies.deletedAt)))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode instansi sudah digunakan');

    const [created] = await db
      .insert(governmentAgencies)
      .values({
        code,
        name: body.name,
        level: body.level,
        sector: body.sector ?? null,
        description: body.description ?? null,
        contactEmail: body.contactEmail ?? null,
        contactPhone: body.contactPhone ?? null,
        website: body.website ?? null,
        address: body.address ?? null,
        isActive: body.isActive,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.agency.create',
      entityType: 'government_agency',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

governmentRoutes.patch(
  '/agencies/:id',
  requirePermission('government:write'),
  validate('json', agencyUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const agency = await getAgency(c.req.param('id'));
    if (body.code && body.code !== agency.code) {
      const [existing] = await db
        .select({ id: governmentAgencies.id })
        .from(governmentAgencies)
        .where(and(eq(governmentAgencies.code, body.code), isNull(governmentAgencies.deletedAt)))
        .limit(1);
      if (existing) throw ApiError.conflict('Kode instansi sudah digunakan');
    }
    const [updated] = await db
      .update(governmentAgencies)
      .set(body)
      .where(eq(governmentAgencies.id, agency.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.agency.update',
      entityType: 'government_agency',
      entityId: agency.id,
      oldValues: { code: agency.code, isActive: agency.isActive },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

governmentRoutes.delete(
  '/agencies/:id',
  requirePermission('government:manage'),
  async (c) => {
    const user = c.get('user');
    const agency = await getAgency(c.req.param('id'));
    await db
      .update(governmentAgencies)
      .set({ deletedAt: new Date(), isActive: false })
      .where(eq(governmentAgencies.id, agency.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.agency.delete',
      entityType: 'government_agency',
      entityId: agency.id,
      oldValues: { code: agency.code, name: agency.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: agency.id, deleted: true });
  },
);

/* ------------------------------- Programs ----------------------------- */

governmentRoutes.get(
  '/programs',
  requirePermission('government:read'),
  validate('query', programListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.agencyId) conditions.push(eq(governmentPrograms.agencyId, query.agencyId));
    if (query.type) conditions.push(eq(governmentPrograms.programType, query.type));
    if (query.status) conditions.push(eq(governmentPrograms.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(governmentPrograms.code, term),
          ilike(governmentPrograms.name, term),
          ilike(governmentPrograms.description, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: governmentPrograms.id,
          agencyId: governmentPrograms.agencyId,
          agencyName: governmentAgencies.name,
          code: governmentPrograms.code,
          name: governmentPrograms.name,
          description: governmentPrograms.description,
          programType: governmentPrograms.programType,
          budget: governmentPrograms.budget,
          currency: governmentPrograms.currency,
          quota: governmentPrograms.quota,
          openAt: governmentPrograms.openAt,
          closeAt: governmentPrograms.closeAt,
          status: governmentPrograms.status,
          requirements: governmentPrograms.requirements,
          createdAt: governmentPrograms.createdAt,
        })
        .from(governmentPrograms)
        .innerJoin(governmentAgencies, eq(governmentAgencies.id, governmentPrograms.agencyId))
        .where(where)
        .orderBy(desc(governmentPrograms.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(governmentPrograms).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

governmentRoutes.post(
  '/programs',
  requirePermission('government:write'),
  validate('json', programCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    await getAgency(body.agencyId);
    if (body.openAt && body.closeAt && body.openAt > body.closeAt) {
      throw ApiError.badRequest('Tanggal buka tidak boleh melebihi tanggal tutup');
    }
    const code = body.code ?? generateCode('GOV');
    const [existing] = await db
      .select({ id: governmentPrograms.id })
      .from(governmentPrograms)
      .where(eq(governmentPrograms.code, code))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode program sudah digunakan');

    const [created] = await db
      .insert(governmentPrograms)
      .values({
        agencyId: body.agencyId,
        code,
        name: body.name,
        description: body.description ?? null,
        programType: body.programType,
        budget: body.budget,
        currency: body.currency,
        quota: body.quota ?? null,
        openAt: body.openAt ?? null,
        closeAt: body.closeAt ?? null,
        status: body.status,
        requirements: body.requirements,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.program.create',
      entityType: 'government_program',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

governmentRoutes.get(
  '/programs/:id',
  requirePermission('government:read'),
  async (c) => {
    const program = await getProgram(c.req.param('id'));
    return ok(c, program);
  },
);

governmentRoutes.patch(
  '/programs/:id',
  requirePermission('government:write'),
  validate('json', programUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const program = await getProgram(c.req.param('id'));
    const openAt = body.openAt ?? program.openAt;
    const closeAt = body.closeAt ?? program.closeAt;
    if (openAt && closeAt && openAt > closeAt) {
      throw ApiError.badRequest('Tanggal buka tidak boleh melebihi tanggal tutup');
    }
    const [updated] = await db
      .update(governmentPrograms)
      .set(body)
      .where(eq(governmentPrograms.id, program.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.program.update',
      entityType: 'government_program',
      entityId: program.id,
      oldValues: { code: program.code, status: program.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

governmentRoutes.delete(
  '/programs/:id',
  requirePermission('government:manage'),
  async (c) => {
    const user = c.get('user');
    const program = await getProgram(c.req.param('id'));
    await db.delete(governmentPrograms).where(eq(governmentPrograms.id, program.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.program.delete',
      entityType: 'government_program',
      entityId: program.id,
      oldValues: { code: program.code, name: program.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: program.id, deleted: true });
  },
);

/* ----------------------------- Applications --------------------------- */

governmentRoutes.get(
  '/applications',
  requirePermission('government:read'),
  validate('query', applicationListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = engagementScopeCondition(
      user,
      permissions,
      programApplications.merchantId,
    );
    if (scope) conditions.push(scope);
    if (query.programId) conditions.push(eq(programApplications.programId, query.programId));
    if (query.merchantId) {
      conditions.push(eq(programApplications.merchantId, query.merchantId));
    }
    if (query.status) conditions.push(eq(programApplications.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: programApplications.id,
          programId: programApplications.programId,
          programName: governmentPrograms.name,
          merchantId: programApplications.merchantId,
          merchantName: merchants.businessName,
          applicationNumber: programApplications.applicationNumber,
          status: programApplications.status,
          submittedAt: programApplications.submittedAt,
          reviewedAt: programApplications.reviewedAt,
          approvedAmount: programApplications.approvedAmount,
          reviewerNotes: programApplications.reviewerNotes,
          createdAt: programApplications.createdAt,
        })
        .from(programApplications)
        .innerJoin(governmentPrograms, eq(governmentPrograms.id, programApplications.programId))
        .innerJoin(merchants, eq(merchants.id, programApplications.merchantId))
        .where(where)
        .orderBy(desc(programApplications.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(programApplications).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

governmentRoutes.post(
  '/applications',
  requirePermission('government:write'),
  validate('json', applicationCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertEngagementAccess(body.merchantId, user, permissions, { manage: true });
    await getProgram(body.programId);
    const [created] = await db
      .insert(programApplications)
      .values({
        programId: body.programId,
        merchantId: body.merchantId,
        applicationNumber: generateCode('APP'),
        status: body.status,
        submittedAt: body.status === 'submitted' ? new Date() : null,
        approvedAmount: body.approvedAmount ?? null,
        reviewerNotes: body.reviewerNotes ?? null,
        documents: body.documents,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.application.create',
      entityType: 'program_application',
      entityId: created!.id,
      newValues: { applicationNumber: created!.applicationNumber, programId: created!.programId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

governmentRoutes.get(
  '/applications/:id',
  requirePermission('government:read'),
  async (c) => {
    const application = await getApplication(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, application);
  },
);

governmentRoutes.patch(
  '/applications/:id',
  requirePermission('government:write'),
  validate('json', applicationUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const application = await getApplication(c.req.param('id'), user, permissions);
    await assertEngagementAccess(application.merchantId, user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(programApplications)
      .set({
        ...body,
        submittedAt:
          body.status === 'submitted' && !application.submittedAt
            ? new Date()
            : application.submittedAt,
        reviewedAt:
          body.status && ['approved', 'rejected', 'disbursed'].includes(body.status)
            ? new Date()
            : application.reviewedAt,
      })
      .where(eq(programApplications.id, application.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.application.update',
      entityType: 'program_application',
      entityId: application.id,
      oldValues: { status: application.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const APPLICATION_ACTIONS: Record<string, string> = {
  submit: 'submitted',
  review: 'under_review',
  approve: 'approved',
  reject: 'rejected',
  disburse: 'disbursed',
};

governmentRoutes.post(
  '/applications/:id/:action',
  requirePermission('government:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = APPLICATION_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi pengajuan tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const application = await getApplication(c.req.param('id'), user, permissions);
    await assertEngagementAccess(application.merchantId, user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(programApplications)
      .set({
        status: status as never,
        submittedAt:
          status === 'submitted' && !application.submittedAt
            ? new Date()
            : application.submittedAt,
        reviewedAt: ['approved', 'rejected', 'disbursed'].includes(status)
          ? new Date()
          : application.reviewedAt,
      })
      .where(eq(programApplications.id, application.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `government.application.${action}`,
      entityType: 'program_application',
      entityId: application.id,
      oldValues: { status: application.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------- Reports ------------------------------ */

governmentRoutes.get(
  '/reports',
  requirePermission('government:read'),
  validate('query', reportListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = engagementScopeCondition(
      user,
      permissions,
      regulatoryReports.merchantId,
    );
    if (scope) conditions.push(scope);
    if (query.agencyId) conditions.push(eq(regulatoryReports.agencyId, query.agencyId));
    if (query.merchantId) conditions.push(eq(regulatoryReports.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(regulatoryReports.marketId, query.marketId));
    if (query.type) conditions.push(eq(regulatoryReports.reportType, query.type));
    if (query.status) conditions.push(eq(regulatoryReports.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(regulatoryReports.reportNumber, term),
          ilike(regulatoryReports.notes, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: regulatoryReports.id,
          agencyId: regulatoryReports.agencyId,
          agencyName: governmentAgencies.name,
          merchantId: regulatoryReports.merchantId,
          merchantName: merchants.businessName,
          marketId: regulatoryReports.marketId,
          marketName: markets.name,
          reportNumber: regulatoryReports.reportNumber,
          reportType: regulatoryReports.reportType,
          periodStart: regulatoryReports.periodStart,
          periodEnd: regulatoryReports.periodEnd,
          status: regulatoryReports.status,
          submittedAt: regulatoryReports.submittedAt,
          notes: regulatoryReports.notes,
          attachments: regulatoryReports.attachments,
          createdAt: regulatoryReports.createdAt,
        })
        .from(regulatoryReports)
        .leftJoin(governmentAgencies, eq(governmentAgencies.id, regulatoryReports.agencyId))
        .leftJoin(merchants, eq(merchants.id, regulatoryReports.merchantId))
        .leftJoin(markets, eq(markets.id, regulatoryReports.marketId))
        .where(where)
        .orderBy(desc(regulatoryReports.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(regulatoryReports).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

governmentRoutes.post(
  '/reports',
  requirePermission('government:write'),
  validate('json', reportCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    if (body.merchantId) {
      await assertEngagementAccess(body.merchantId, user, permissions, { manage: true });
    } else if (!permissions.has('*')) {
      throw ApiError.badRequest('Isi merchantId atau gunakan akun admin platform');
    }
    if (body.periodStart && body.periodEnd && body.periodStart > body.periodEnd) {
      throw ApiError.badRequest('Periode mulai tidak boleh melebihi periode akhir');
    }
    const [created] = await db
      .insert(regulatoryReports)
      .values({
        agencyId: body.agencyId ?? null,
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        reportNumber: generateCode('RGL'),
        reportType: body.reportType,
        periodStart: body.periodStart ?? null,
        periodEnd: body.periodEnd ?? null,
        status: body.status,
        submittedAt: body.status === 'submitted' ? new Date() : null,
        notes: body.notes ?? null,
        attachments: body.attachments,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.report.create',
      entityType: 'regulatory_report',
      entityId: created!.id,
      newValues: { reportNumber: created!.reportNumber, reportType: created!.reportType },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

governmentRoutes.get(
  '/reports/:id',
  requirePermission('government:read'),
  async (c) => {
    const report = await getReport(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, report);
  },
);

governmentRoutes.patch(
  '/reports/:id',
  requirePermission('government:write'),
  validate('json', reportUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const report = await getReport(c.req.param('id'), user, permissions);
    const [updated] = await db
      .update(regulatoryReports)
      .set({
        ...body,
        submittedAt:
          body.status === 'submitted' && !report.submittedAt
            ? new Date()
            : report.submittedAt,
      })
      .where(eq(regulatoryReports.id, report.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.report.update',
      entityType: 'regulatory_report',
      entityId: report.id,
      oldValues: { status: report.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const REPORT_ACTIONS: Record<string, string> = {
  submit: 'submitted',
  accept: 'accepted',
  reject: 'rejected',
};

governmentRoutes.post(
  '/reports/:id/:action',
  requirePermission('government:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = REPORT_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi laporan tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const report = await getReport(c.req.param('id'), user, permissions);
    const [updated] = await db
      .update(regulatoryReports)
      .set({
        status: status as never,
        submittedAt:
          status === 'submitted' && !report.submittedAt ? new Date() : report.submittedAt,
      })
      .where(eq(regulatoryReports.id, report.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `government.report.${action}`,
      entityType: 'regulatory_report',
      entityId: report.id,
      oldValues: { status: report.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------ Licenses ------------------------------ */

governmentRoutes.get(
  '/licenses',
  requirePermission('government:read'),
  validate('query', licenseListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = engagementScopeCondition(
      user,
      permissions,
      businessLicenses.merchantId,
    );
    if (scope) conditions.push(scope);
    if (query.agencyId) conditions.push(eq(businessLicenses.agencyId, query.agencyId));
    if (query.merchantId) conditions.push(eq(businessLicenses.merchantId, query.merchantId));
    if (query.status) conditions.push(eq(businessLicenses.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(businessLicenses.licenseNumber, term),
          ilike(businessLicenses.licenseType, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: businessLicenses.id,
          agencyId: businessLicenses.agencyId,
          agencyName: governmentAgencies.name,
          merchantId: businessLicenses.merchantId,
          merchantName: merchants.businessName,
          licenseNumber: businessLicenses.licenseNumber,
          licenseType: businessLicenses.licenseType,
          issuedAt: businessLicenses.issuedAt,
          expiresAt: businessLicenses.expiresAt,
          status: businessLicenses.status,
          documentUrl: businessLicenses.documentUrl,
          createdAt: businessLicenses.createdAt,
        })
        .from(businessLicenses)
        .leftJoin(governmentAgencies, eq(governmentAgencies.id, businessLicenses.agencyId))
        .innerJoin(merchants, eq(merchants.id, businessLicenses.merchantId))
        .where(where)
        .orderBy(desc(businessLicenses.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(businessLicenses).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

governmentRoutes.post(
  '/licenses',
  requirePermission('government:write'),
  validate('json', licenseCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertEngagementAccess(body.merchantId, user, permissions, { manage: true });
    const [existing] = await db
      .select({ id: businessLicenses.id })
      .from(businessLicenses)
      .where(eq(businessLicenses.licenseNumber, body.licenseNumber))
      .limit(1);
    if (existing) throw ApiError.conflict('Nomor izin sudah digunakan');
    if (body.issuedAt && body.expiresAt && body.issuedAt > body.expiresAt) {
      throw ApiError.badRequest('Tanggal terbit tidak boleh melebihi tanggal kedaluwarsa');
    }
    const [created] = await db
      .insert(businessLicenses)
      .values({
        agencyId: body.agencyId ?? null,
        merchantId: body.merchantId,
        licenseNumber: body.licenseNumber,
        licenseType: body.licenseType,
        issuedAt: body.issuedAt ?? null,
        expiresAt: body.expiresAt ?? null,
        status: body.status,
        documentUrl: body.documentUrl ?? null,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.license.create',
      entityType: 'business_license',
      entityId: created!.id,
      newValues: { licenseNumber: created!.licenseNumber, licenseType: created!.licenseType },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

governmentRoutes.patch(
  '/licenses/:id',
  requirePermission('government:write'),
  validate('json', licenseUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const license = await getLicense(c.req.param('id'), user, permissions);
    await assertEngagementAccess(license.merchantId, user, permissions, {
      manage: true,
    });
    if (body.licenseNumber && body.licenseNumber !== license.licenseNumber) {
      const [existing] = await db
        .select({ id: businessLicenses.id })
        .from(businessLicenses)
        .where(eq(businessLicenses.licenseNumber, body.licenseNumber))
        .limit(1);
      if (existing) throw ApiError.conflict('Nomor izin sudah digunakan');
    }
    const [updated] = await db
      .update(businessLicenses)
      .set(body)
      .where(eq(businessLicenses.id, license.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.license.update',
      entityType: 'business_license',
      entityId: license.id,
      oldValues: { status: license.status, licenseNumber: license.licenseNumber },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

governmentRoutes.delete(
  '/licenses/:id',
  requirePermission('government:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const license = await getLicense(c.req.param('id'), user, permissions);
    await assertEngagementAccess(license.merchantId, user, permissions, {
      manage: true,
    });
    await db.delete(businessLicenses).where(eq(businessLicenses.id, license.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'government.license.delete',
      entityType: 'business_license',
      entityId: license.id,
      oldValues: { licenseNumber: license.licenseNumber },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: license.id, deleted: true });
  },
);
