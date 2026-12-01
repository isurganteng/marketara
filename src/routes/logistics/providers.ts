import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  deliveryZones,
  logisticsProviders,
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
  assertLogisticsAccess,
  getProvider,
  getZone,
  logisticsScopeCondition,
  numericSchema,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const providerTypeSchema = z.enum([
  'courier',
  'freight',
  'instant',
  'third_party',
  'internal',
]);
const providerStatusSchema = z.enum(['active', 'inactive', 'suspended']);
const zoneStatusSchema = z.enum(['active', 'inactive']);

const providerListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  type: providerTypeSchema.optional(),
  status: providerStatusSchema.optional(),
});

const providerCreateSchema = z.object({
  merchantId: z.uuid(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  type: providerTypeSchema.default('third_party'),
  contactName: z.string().trim().max(255).optional(),
  contactEmail: z.email().max(255).optional(),
  contactPhone: z.string().trim().max(32).optional(),
  trackingUrl: z.string().trim().max(512).optional(),
  coverageArea: z.string().trim().max(255).optional(),
  status: providerStatusSchema.default('active'),
  notes: z.string().trim().max(2000).optional(),
});
const providerUpdateSchema = providerCreateSchema.omit({ merchantId: true }).partial();

const zoneListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  status: zoneStatusSchema.optional(),
});

const zoneCreateSchema = z.object({
  merchantId: z.uuid(),
  providerId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  city: z.string().trim().max(120).optional(),
  province: z.string().trim().max(120).optional(),
  postalCodes: z.array(z.string().trim().max(20)).max(200).default([]),
  baseFee: numericSchema.default('0'),
  perKmFee: numericSchema.default('0'),
  minEtaMinutes: z.coerce.number().int().min(0).max(100000).optional(),
  maxEtaMinutes: z.coerce.number().int().min(0).max(100000).optional(),
  codEnabled: z.boolean().default(false),
  status: zoneStatusSchema.default('active'),
  notes: z.string().trim().max(2000).optional(),
});
const zoneUpdateSchema = zoneCreateSchema.omit({ merchantId: true }).partial();

export const logisticsProviderRoutes = new Hono<AppEnv>();

/* ------------------------------ Providers ----------------------------- */

logisticsProviderRoutes.get(
  '/providers',
  requirePermission('logistics:read'),
  validate('query', providerListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(logisticsProviders.deletedAt)];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(logisticsProviders.merchantId, query.merchantId));
    if (query.type) conditions.push(eq(logisticsProviders.type, query.type));
    if (query.status) conditions.push(eq(logisticsProviders.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(logisticsProviders.code, term),
          ilike(logisticsProviders.name, term),
          ilike(logisticsProviders.contactName, term),
          ilike(logisticsProviders.contactEmail, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: logisticsProviders.id,
          merchantId: logisticsProviders.merchantId,
          merchantName: merchants.businessName,
          code: logisticsProviders.code,
          name: logisticsProviders.name,
          type: logisticsProviders.type,
          contactName: logisticsProviders.contactName,
          contactEmail: logisticsProviders.contactEmail,
          contactPhone: logisticsProviders.contactPhone,
          trackingUrl: logisticsProviders.trackingUrl,
          coverageArea: logisticsProviders.coverageArea,
          status: logisticsProviders.status,
          createdAt: logisticsProviders.createdAt,
        })
        .from(logisticsProviders)
        .innerJoin(merchants, eq(merchants.id, logisticsProviders.merchantId))
        .where(where)
        .orderBy(desc(logisticsProviders.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(logisticsProviders)
        .innerJoin(merchants, eq(merchants.id, logisticsProviders.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsProviderRoutes.post(
  '/providers',
  requirePermission('logistics:write'),
  validate('json', providerCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });

    const code = body.code ?? generateCode('LSP');
    const [existing] = await db
      .select({ id: logisticsProviders.id })
      .from(logisticsProviders)
      .where(
        and(
          eq(logisticsProviders.merchantId, body.merchantId),
          eq(logisticsProviders.code, code),
          isNull(logisticsProviders.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode penyedia logistik sudah digunakan');

    const [created] = await db
      .insert(logisticsProviders)
      .values({
        merchantId: body.merchantId,
        code,
        name: body.name,
        type: body.type,
        contactName: body.contactName ?? null,
        contactEmail: body.contactEmail ?? null,
        contactPhone: body.contactPhone ?? null,
        trackingUrl: body.trackingUrl ?? null,
        coverageArea: body.coverageArea ?? null,
        status: body.status,
        notes: body.notes ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.provider.create',
      entityType: 'logistics_provider',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsProviderRoutes.get(
  '/providers/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { provider } = await getProvider(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, provider);
  },
);

logisticsProviderRoutes.patch(
  '/providers/:id',
  requirePermission('logistics:write'),
  validate('json', providerUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { provider } = await getProvider(c.req.param('id'), user, permissions, {
      manage: true,
    });

    if (body.code && body.code !== provider.code) {
      const [existing] = await db
        .select({ id: logisticsProviders.id })
        .from(logisticsProviders)
        .where(
          and(
            eq(logisticsProviders.merchantId, provider.merchantId),
            eq(logisticsProviders.code, body.code),
            isNull(logisticsProviders.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode penyedia logistik sudah digunakan');
    }

    const [updated] = await db
      .update(logisticsProviders)
      .set(body)
      .where(eq(logisticsProviders.id, provider.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.provider.update',
      entityType: 'logistics_provider',
      entityId: provider.id,
      oldValues: { code: provider.code, name: provider.name, status: provider.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsProviderRoutes.delete(
  '/providers/:id',
  requirePermission('logistics:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { provider } = await getProvider(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db
      .update(logisticsProviders)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(logisticsProviders.id, provider.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.provider.delete',
      entityType: 'logistics_provider',
      entityId: provider.id,
      oldValues: { code: provider.code, name: provider.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: provider.id, deleted: true });
  },
);

logisticsProviderRoutes.get(
  '/provider-options',
  requirePermission('logistics:read'),
  validate(
    'query',
    z.object({
      merchantId: z.uuid().optional(),
      search: z.string().trim().max(100).optional(),
    }),
  ),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conditions: SQL[] = [
      isNull(logisticsProviders.deletedAt),
      eq(logisticsProviders.status, 'active'),
    ];
    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(logisticsProviders.merchantId, query.merchantId));
    if (query.search) conditions.push(ilike(logisticsProviders.name, `%${query.search}%`));

    const rows = await db
      .select({
        id: logisticsProviders.id,
        merchantId: logisticsProviders.merchantId,
        code: logisticsProviders.code,
        name: logisticsProviders.name,
        type: logisticsProviders.type,
      })
      .from(logisticsProviders)
      .where(and(...conditions))
      .orderBy(asc(logisticsProviders.name))
      .limit(100);
    return ok(c, rows);
  },
);

/* -------------------------------- Zones -------------------------------- */

logisticsProviderRoutes.get(
  '/zones',
  requirePermission('logistics:read'),
  validate('query', zoneListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(deliveryZones.deletedAt)];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(deliveryZones.merchantId, query.merchantId));
    if (query.providerId) conditions.push(eq(deliveryZones.providerId, query.providerId));
    if (query.status) conditions.push(eq(deliveryZones.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(deliveryZones.code, term),
          ilike(deliveryZones.name, term),
          ilike(deliveryZones.city, term),
          ilike(deliveryZones.province, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: deliveryZones.id,
          merchantId: deliveryZones.merchantId,
          merchantName: merchants.businessName,
          providerId: deliveryZones.providerId,
          providerName: logisticsProviders.name,
          code: deliveryZones.code,
          name: deliveryZones.name,
          city: deliveryZones.city,
          province: deliveryZones.province,
          postalCodes: deliveryZones.postalCodes,
          baseFee: deliveryZones.baseFee,
          perKmFee: deliveryZones.perKmFee,
          minEtaMinutes: deliveryZones.minEtaMinutes,
          maxEtaMinutes: deliveryZones.maxEtaMinutes,
          codEnabled: deliveryZones.codEnabled,
          status: deliveryZones.status,
          createdAt: deliveryZones.createdAt,
        })
        .from(deliveryZones)
        .innerJoin(merchants, eq(merchants.id, deliveryZones.merchantId))
        .leftJoin(logisticsProviders, eq(logisticsProviders.id, deliveryZones.providerId))
        .where(where)
        .orderBy(desc(deliveryZones.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(deliveryZones)
        .innerJoin(merchants, eq(merchants.id, deliveryZones.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsProviderRoutes.post(
  '/zones',
  requirePermission('logistics:write'),
  validate('json', zoneCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });
    if (body.providerId) {
      const { provider } = await getProvider(body.providerId, user, permissions);
      if (provider.merchantId !== body.merchantId) {
        throw ApiError.badRequest('Penyedia logistik tidak berasal dari merchant yang sama');
      }
    }
    if (
      body.minEtaMinutes !== undefined &&
      body.maxEtaMinutes !== undefined &&
      body.minEtaMinutes > body.maxEtaMinutes
    ) {
      throw ApiError.badRequest('ETA minimum tidak boleh melebihi ETA maksimum');
    }

    const code = body.code ?? generateCode('ZON');
    const [existing] = await db
      .select({ id: deliveryZones.id })
      .from(deliveryZones)
      .where(
        and(
          eq(deliveryZones.merchantId, body.merchantId),
          eq(deliveryZones.code, code),
          isNull(deliveryZones.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode zona sudah digunakan');

    const [created] = await db
      .insert(deliveryZones)
      .values({
        merchantId: body.merchantId,
        providerId: body.providerId ?? null,
        code,
        name: body.name,
        city: body.city ?? null,
        province: body.province ?? null,
        postalCodes: body.postalCodes,
        baseFee: body.baseFee,
        perKmFee: body.perKmFee,
        minEtaMinutes: body.minEtaMinutes ?? null,
        maxEtaMinutes: body.maxEtaMinutes ?? null,
        codEnabled: body.codEnabled,
        status: body.status,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.zone.create',
      entityType: 'delivery_zone',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsProviderRoutes.get(
  '/zones/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { zone } = await getZone(c.req.param('id'), c.get('user'), c.get('permissions'));
    return ok(c, zone);
  },
);

logisticsProviderRoutes.patch(
  '/zones/:id',
  requirePermission('logistics:write'),
  validate('json', zoneUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { zone } = await getZone(c.req.param('id'), user, permissions, { manage: true });

    if (body.code && body.code !== zone.code) {
      const [existing] = await db
        .select({ id: deliveryZones.id })
        .from(deliveryZones)
        .where(
          and(
            eq(deliveryZones.merchantId, zone.merchantId),
            eq(deliveryZones.code, body.code),
            isNull(deliveryZones.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode zona sudah digunakan');
    }
    if (body.providerId) {
      const { provider } = await getProvider(body.providerId, user, permissions);
      if (provider.merchantId !== zone.merchantId) {
        throw ApiError.badRequest('Penyedia logistik tidak berasal dari merchant yang sama');
      }
    }
    const minEta = body.minEtaMinutes ?? zone.minEtaMinutes;
    const maxEta = body.maxEtaMinutes ?? zone.maxEtaMinutes;
    if (minEta !== null && maxEta !== null && minEta > maxEta) {
      throw ApiError.badRequest('ETA minimum tidak boleh melebihi ETA maksimum');
    }

    const [updated] = await db
      .update(deliveryZones)
      .set(body)
      .where(eq(deliveryZones.id, zone.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.zone.update',
      entityType: 'delivery_zone',
      entityId: zone.id,
      oldValues: { code: zone.code, name: zone.name, status: zone.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsProviderRoutes.delete(
  '/zones/:id',
  requirePermission('logistics:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { zone } = await getZone(c.req.param('id'), user, permissions, { manage: true });
    await db
      .update(deliveryZones)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(deliveryZones.id, zone.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.zone.delete',
      entityType: 'delivery_zone',
      entityId: zone.id,
      oldValues: { code: zone.code, name: zone.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: zone.id, deleted: true });
  },
);
