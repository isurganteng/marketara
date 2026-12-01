import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  merchants,
  serviceCategories,
  serviceListings,
  servicePackages,
  serviceProviders,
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
  assertServiceAccess,
  getListing,
  getPackage,
  getProvider,
  numericSchema,
  serviceMerchantScopeCondition,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const providerTypeSchema = z.enum([
  'individual',
  'business',
  'agency',
  'freelancer',
  'cooperative',
]);
const providerStatusSchema = z.enum([
  'pending_verification',
  'active',
  'inactive',
  'suspended',
]);
const listingStatusSchema = z.enum(['draft', 'published', 'paused', 'archived']);
const pricingTypeSchema = z.enum(['fixed', 'hourly', 'daily', 'package', 'custom']);

const categoryListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  isActive: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
});
const categoryCreateSchema = z.object({
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(128),
  description: z.string().trim().max(2000).optional(),
  icon: z.string().trim().max(64).optional(),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
});
const categoryUpdateSchema = categoryCreateSchema.partial();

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
  type: providerTypeSchema.default('business'),
  description: z.string().trim().max(4000).optional(),
  contactName: z.string().trim().max(255).optional(),
  contactEmail: z.email().max(255).optional(),
  contactPhone: z.string().trim().max(32).optional(),
  website: z.string().trim().max(512).optional(),
  city: z.string().trim().max(120).optional(),
  province: z.string().trim().max(120).optional(),
  status: providerStatusSchema.default('pending_verification'),
  notes: z.string().trim().max(2000).optional(),
});
const providerUpdateSchema = providerCreateSchema.omit({ merchantId: true }).partial();

const listingListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  categoryId: z.uuid().optional(),
  status: listingStatusSchema.optional(),
  pricingType: pricingTypeSchema.optional(),
});
const listingCreateSchema = z.object({
  merchantId: z.uuid(),
  providerId: z.uuid(),
  categoryId: z.uuid().optional(),
  code: codeSchema.optional(),
  title: z.string().trim().min(2).max(255),
  description: z.string().trim().max(8000).optional(),
  pricingType: pricingTypeSchema.default('fixed'),
  basePrice: numericSchema.default('0'),
  currency: z.string().trim().length(3).default('IDR'),
  durationDays: z.coerce.number().int().min(0).max(3650).optional(),
  status: listingStatusSchema.default('draft'),
  isFeatured: z.boolean().default(false),
});
const listingUpdateSchema = listingCreateSchema
  .omit({ merchantId: true, providerId: true })
  .partial();

const packageListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  listingId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
});
const packageCreateSchema = z.object({
  listingId: z.uuid(),
  name: z.string().trim().min(2).max(255),
  description: z.string().trim().max(4000).optional(),
  price: numericSchema.default('0'),
  durationDays: z.coerce.number().int().min(0).max(3650).optional(),
  deliverables: z.array(z.string().trim().max(255)).max(100).default([]),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});
const packageUpdateSchema = packageCreateSchema.omit({ listingId: true }).partial();

export const serviceCatalogRoutes = new Hono<AppEnv>();

/* ----------------------------- Categories ----------------------------- */

serviceCatalogRoutes.get(
  '/categories',
  requirePermission('service:read'),
  validate('query', categoryListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.isActive !== undefined) conditions.push(eq(serviceCategories.isActive, query.isActive));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(serviceCategories.code, term),
          ilike(serviceCategories.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select()
        .from(serviceCategories)
        .where(where)
        .orderBy(asc(serviceCategories.sortOrder), asc(serviceCategories.name))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(serviceCategories).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceCatalogRoutes.post(
  '/categories',
  requirePermission('service:manage'),
  validate('json', categoryCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const code = body.code ?? generateCode('SVC');
    const [existing] = await db
      .select({ id: serviceCategories.id })
      .from(serviceCategories)
      .where(eq(serviceCategories.code, code))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode kategori jasa sudah digunakan');

    const [created] = await db
      .insert(serviceCategories)
      .values({
        code,
        name: body.name,
        description: body.description ?? null,
        icon: body.icon ?? null,
        sortOrder: body.sortOrder,
        isActive: body.isActive,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.category.create',
      entityType: 'service_category',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceCatalogRoutes.patch(
  '/categories/:id',
  requirePermission('service:manage'),
  validate('json', categoryUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const [category] = await db
      .select()
      .from(serviceCategories)
      .where(eq(serviceCategories.id, c.req.param('id')))
      .limit(1);
    if (!category) throw ApiError.notFound('Kategori jasa tidak ditemukan');
    if (body.code && body.code !== category.code) {
      const [existing] = await db
        .select({ id: serviceCategories.id })
        .from(serviceCategories)
        .where(eq(serviceCategories.code, body.code))
        .limit(1);
      if (existing) throw ApiError.conflict('Kode kategori jasa sudah digunakan');
    }
    const [updated] = await db
      .update(serviceCategories)
      .set(body)
      .where(eq(serviceCategories.id, category.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.category.update',
      entityType: 'service_category',
      entityId: category.id,
      oldValues: { code: category.code, name: category.name },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

serviceCatalogRoutes.delete(
  '/categories/:id',
  requirePermission('service:manage'),
  async (c) => {
    const user = c.get('user');
    const [category] = await db
      .select()
      .from(serviceCategories)
      .where(eq(serviceCategories.id, c.req.param('id')))
      .limit(1);
    if (!category) throw ApiError.notFound('Kategori jasa tidak ditemukan');
    await db.delete(serviceCategories).where(eq(serviceCategories.id, category.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.category.delete',
      entityType: 'service_category',
      entityId: category.id,
      oldValues: { code: category.code, name: category.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: category.id, deleted: true });
  },
);

/* ------------------------------ Providers ----------------------------- */

serviceCatalogRoutes.get(
  '/providers',
  requirePermission('service:read'),
  validate('query', providerListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(serviceProviders.deletedAt)];

    const scope = serviceMerchantScopeCondition(user, permissions, serviceProviders.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceProviders.merchantId, query.merchantId));
    if (query.type) conditions.push(eq(serviceProviders.type, query.type));
    if (query.status) conditions.push(eq(serviceProviders.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(serviceProviders.code, term),
          ilike(serviceProviders.name, term),
          ilike(serviceProviders.contactName, term),
          ilike(serviceProviders.contactEmail, term),
          ilike(serviceProviders.city, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: serviceProviders.id,
          merchantId: serviceProviders.merchantId,
          merchantName: merchants.businessName,
          code: serviceProviders.code,
          name: serviceProviders.name,
          type: serviceProviders.type,
          description: serviceProviders.description,
          contactName: serviceProviders.contactName,
          contactEmail: serviceProviders.contactEmail,
          contactPhone: serviceProviders.contactPhone,
          website: serviceProviders.website,
          city: serviceProviders.city,
          province: serviceProviders.province,
          rating: serviceProviders.rating,
          completedOrders: serviceProviders.completedOrders,
          status: serviceProviders.status,
          createdAt: serviceProviders.createdAt,
        })
        .from(serviceProviders)
        .innerJoin(merchants, eq(merchants.id, serviceProviders.merchantId))
        .where(where)
        .orderBy(desc(serviceProviders.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(serviceProviders)
        .innerJoin(merchants, eq(merchants.id, serviceProviders.merchantId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceCatalogRoutes.post(
  '/providers',
  requirePermission('service:write'),
  validate('json', providerCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertServiceAccess(body.merchantId, user, permissions, { manage: true });

    const code = body.code ?? generateCode('PRV');
    const [existing] = await db
      .select({ id: serviceProviders.id })
      .from(serviceProviders)
      .where(
        and(
          eq(serviceProviders.merchantId, body.merchantId),
          eq(serviceProviders.code, code),
          isNull(serviceProviders.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode penyedia jasa sudah digunakan');

    const [created] = await db
      .insert(serviceProviders)
      .values({
        merchantId: body.merchantId,
        code,
        name: body.name,
        type: body.type,
        description: body.description ?? null,
        contactName: body.contactName ?? null,
        contactEmail: body.contactEmail ?? null,
        contactPhone: body.contactPhone ?? null,
        website: body.website ?? null,
        city: body.city ?? null,
        province: body.province ?? null,
        status: body.status,
        verifiedAt: body.status === 'active' ? new Date() : null,
        notes: body.notes ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.provider.create',
      entityType: 'service_provider',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceCatalogRoutes.get(
  '/providers/:id',
  requirePermission('service:read'),
  async (c) => {
    const { provider } = await getProvider(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, provider);
  },
);

serviceCatalogRoutes.patch(
  '/providers/:id',
  requirePermission('service:write'),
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
        .select({ id: serviceProviders.id })
        .from(serviceProviders)
        .where(
          and(
            eq(serviceProviders.merchantId, provider.merchantId),
            eq(serviceProviders.code, body.code),
            isNull(serviceProviders.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode penyedia jasa sudah digunakan');
    }

    const [updated] = await db
      .update(serviceProviders)
      .set({
        ...body,
        verifiedAt:
          body.status === 'active' && !provider.verifiedAt ? new Date() : undefined,
      })
      .where(eq(serviceProviders.id, provider.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.provider.update',
      entityType: 'service_provider',
      entityId: provider.id,
      oldValues: { code: provider.code, status: provider.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

serviceCatalogRoutes.delete(
  '/providers/:id',
  requirePermission('service:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { provider } = await getProvider(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db
      .update(serviceProviders)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(serviceProviders.id, provider.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.provider.delete',
      entityType: 'service_provider',
      entityId: provider.id,
      oldValues: { code: provider.code, name: provider.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: provider.id, deleted: true });
  },
);

serviceCatalogRoutes.get(
  '/provider-options',
  requirePermission('service:read'),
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
      isNull(serviceProviders.deletedAt),
      eq(serviceProviders.status, 'active'),
    ];
    const scope = serviceMerchantScopeCondition(user, permissions, serviceProviders.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceProviders.merchantId, query.merchantId));
    if (query.search) conditions.push(ilike(serviceProviders.name, `%${query.search}%`));

    const rows = await db
      .select({
        id: serviceProviders.id,
        merchantId: serviceProviders.merchantId,
        code: serviceProviders.code,
        name: serviceProviders.name,
        type: serviceProviders.type,
      })
      .from(serviceProviders)
      .where(and(...conditions))
      .orderBy(asc(serviceProviders.name))
      .limit(100);
    return ok(c, rows);
  },
);

/* ------------------------------- Listings ----------------------------- */

serviceCatalogRoutes.get(
  '/listings',
  requirePermission('service:read'),
  validate('query', listingListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(serviceListings.deletedAt)];

    const scope = serviceMerchantScopeCondition(user, permissions, serviceListings.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceListings.merchantId, query.merchantId));
    if (query.providerId) conditions.push(eq(serviceListings.providerId, query.providerId));
    if (query.categoryId) conditions.push(eq(serviceListings.categoryId, query.categoryId));
    if (query.status) conditions.push(eq(serviceListings.status, query.status));
    if (query.pricingType) conditions.push(eq(serviceListings.pricingType, query.pricingType));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(serviceListings.code, term),
          ilike(serviceListings.title, term),
          ilike(serviceListings.description, term),
          ilike(serviceProviders.name, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: serviceListings.id,
          merchantId: serviceListings.merchantId,
          merchantName: merchants.businessName,
          providerId: serviceListings.providerId,
          providerName: serviceProviders.name,
          categoryId: serviceListings.categoryId,
          categoryName: serviceCategories.name,
          code: serviceListings.code,
          title: serviceListings.title,
          description: serviceListings.description,
          pricingType: serviceListings.pricingType,
          basePrice: serviceListings.basePrice,
          currency: serviceListings.currency,
          durationDays: serviceListings.durationDays,
          status: serviceListings.status,
          isFeatured: serviceListings.isFeatured,
          createdAt: serviceListings.createdAt,
        })
        .from(serviceListings)
        .innerJoin(merchants, eq(merchants.id, serviceListings.merchantId))
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceListings.providerId))
        .leftJoin(serviceCategories, eq(serviceCategories.id, serviceListings.categoryId))
        .where(where)
        .orderBy(desc(serviceListings.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(serviceListings)
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceListings.providerId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceCatalogRoutes.post(
  '/listings',
  requirePermission('service:write'),
  validate('json', listingCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertServiceAccess(body.merchantId, user, permissions, { manage: true });
    const { provider } = await getProvider(body.providerId, user, permissions);
    if (provider.merchantId !== body.merchantId) {
      throw ApiError.badRequest('Penyedia jasa tidak berasal dari merchant yang sama');
    }
    if (body.categoryId) {
      const [category] = await db
        .select({ id: serviceCategories.id })
        .from(serviceCategories)
        .where(eq(serviceCategories.id, body.categoryId))
        .limit(1);
      if (!category) throw ApiError.badRequest('Kategori jasa tidak ditemukan');
    }

    const code = body.code ?? generateCode('LST');
    const [existing] = await db
      .select({ id: serviceListings.id })
      .from(serviceListings)
      .where(
        and(
          eq(serviceListings.merchantId, body.merchantId),
          eq(serviceListings.code, code),
          isNull(serviceListings.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode listing jasa sudah digunakan');

    const [created] = await db
      .insert(serviceListings)
      .values({
        merchantId: body.merchantId,
        providerId: body.providerId,
        categoryId: body.categoryId ?? null,
        code,
        title: body.title,
        description: body.description ?? null,
        pricingType: body.pricingType,
        basePrice: body.basePrice,
        currency: body.currency,
        durationDays: body.durationDays ?? null,
        status: body.status,
        isFeatured: body.isFeatured,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.listing.create',
      entityType: 'service_listing',
      entityId: created!.id,
      newValues: { code: created!.code, title: created!.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceCatalogRoutes.get(
  '/listings/:id',
  requirePermission('service:read'),
  async (c) => {
    const { listing } = await getListing(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    const packages = await db
      .select()
      .from(servicePackages)
      .where(eq(servicePackages.listingId, listing.id))
      .orderBy(asc(servicePackages.sortOrder));
    return ok(c, { ...listing, packages });
  },
);

serviceCatalogRoutes.patch(
  '/listings/:id',
  requirePermission('service:write'),
  validate('json', listingUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { listing } = await getListing(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (body.code && body.code !== listing.code) {
      const [existing] = await db
        .select({ id: serviceListings.id })
        .from(serviceListings)
        .where(
          and(
            eq(serviceListings.merchantId, listing.merchantId),
            eq(serviceListings.code, body.code),
            isNull(serviceListings.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode listing jasa sudah digunakan');
    }
    if (body.categoryId) {
      const [category] = await db
        .select({ id: serviceCategories.id })
        .from(serviceCategories)
        .where(eq(serviceCategories.id, body.categoryId))
        .limit(1);
      if (!category) throw ApiError.badRequest('Kategori jasa tidak ditemukan');
    }
    const [updated] = await db
      .update(serviceListings)
      .set(body)
      .where(eq(serviceListings.id, listing.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.listing.update',
      entityType: 'service_listing',
      entityId: listing.id,
      oldValues: { code: listing.code, status: listing.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

serviceCatalogRoutes.delete(
  '/listings/:id',
  requirePermission('service:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { listing } = await getListing(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db
      .update(serviceListings)
      .set({ deletedAt: new Date(), status: 'archived' })
      .where(eq(serviceListings.id, listing.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.listing.delete',
      entityType: 'service_listing',
      entityId: listing.id,
      oldValues: { code: listing.code, title: listing.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: listing.id, deleted: true });
  },
);

serviceCatalogRoutes.get(
  '/listing-options',
  requirePermission('service:read'),
  validate(
    'query',
    z.object({
      merchantId: z.uuid().optional(),
      categoryId: z.uuid().optional(),
      search: z.string().trim().max(100).optional(),
    }),
  ),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conditions: SQL[] = [
      isNull(serviceListings.deletedAt),
      eq(serviceListings.status, 'published'),
    ];
    const scope = serviceMerchantScopeCondition(user, permissions, serviceListings.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceListings.merchantId, query.merchantId));
    if (query.categoryId) conditions.push(eq(serviceListings.categoryId, query.categoryId));
    if (query.search) conditions.push(ilike(serviceListings.title, `%${query.search}%`));

    const rows = await db
      .select({
        id: serviceListings.id,
        merchantId: serviceListings.merchantId,
        providerId: serviceListings.providerId,
        code: serviceListings.code,
        title: serviceListings.title,
        pricingType: serviceListings.pricingType,
        basePrice: serviceListings.basePrice,
      })
      .from(serviceListings)
      .where(and(...conditions))
      .orderBy(asc(serviceListings.title))
      .limit(100);
    return ok(c, rows);
  },
);

/* -------------------------------- Packages ---------------------------- */

serviceCatalogRoutes.get(
  '/packages',
  requirePermission('service:read'),
  validate('query', packageListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = serviceMerchantScopeCondition(user, permissions, serviceListings.merchantId);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceListings.merchantId, query.merchantId));
    if (query.listingId) conditions.push(eq(servicePackages.listingId, query.listingId));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: servicePackages.id,
          listingId: servicePackages.listingId,
          listingTitle: serviceListings.title,
          name: servicePackages.name,
          description: servicePackages.description,
          price: servicePackages.price,
          durationDays: servicePackages.durationDays,
          deliverables: servicePackages.deliverables,
          isActive: servicePackages.isActive,
          sortOrder: servicePackages.sortOrder,
          createdAt: servicePackages.createdAt,
        })
        .from(servicePackages)
        .innerJoin(serviceListings, eq(serviceListings.id, servicePackages.listingId))
        .where(where)
        .orderBy(desc(servicePackages.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(servicePackages)
        .innerJoin(serviceListings, eq(serviceListings.id, servicePackages.listingId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceCatalogRoutes.post(
  '/packages',
  requirePermission('service:write'),
  validate('json', packageCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { listing } = await getListing(body.listingId, user, permissions, { manage: true });
    const [created] = await db
      .insert(servicePackages)
      .values({
        listingId: listing.id,
        name: body.name,
        description: body.description ?? null,
        price: body.price,
        durationDays: body.durationDays ?? null,
        deliverables: body.deliverables,
        isActive: body.isActive,
        sortOrder: body.sortOrder,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.package.create',
      entityType: 'service_package',
      entityId: created!.id,
      newValues: { listingId: listing.id, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceCatalogRoutes.patch(
  '/packages/:id',
  requirePermission('service:write'),
  validate('json', packageUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { package: pkg } = await getPackage(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(servicePackages)
      .set(body)
      .where(eq(servicePackages.id, pkg.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.package.update',
      entityType: 'service_package',
      entityId: pkg.id,
      oldValues: { name: pkg.name, price: pkg.price },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

serviceCatalogRoutes.delete(
  '/packages/:id',
  requirePermission('service:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { package: pkg } = await getPackage(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db.delete(servicePackages).where(eq(servicePackages.id, pkg.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.package.delete',
      entityType: 'service_package',
      entityId: pkg.id,
      oldValues: { name: pkg.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: pkg.id, deleted: true });
  },
);
