import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  merchants,
  wholesaleCustomers,
  wholesaleTiers,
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
  assertWholesaleAccess,
  getCustomer,
  getTier,
  numericSchema,
  percentageSchema,
  wholesaleScopeCondition,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const tierStatusSchema = z.enum(['active', 'inactive']);
const customerStatusSchema = z.enum(['active', 'inactive', 'suspended']);

const tierListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  status: tierStatusSchema.optional(),
});
const tierCreateSchema = z.object({
  merchantId: z.uuid(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  minOrderValue: numericSchema.default('0'),
  discountPercent: percentageSchema.default('0'),
  status: tierStatusSchema.default('active'),
  notes: z.string().trim().max(2000).optional(),
});
const tierUpdateSchema = tierCreateSchema.omit({ merchantId: true }).partial();

const customerListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  tierId: z.uuid().optional(),
  status: customerStatusSchema.optional(),
});
const customerCreateSchema = z.object({
  merchantId: z.uuid(),
  tierId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  businessName: z.string().trim().max(255).optional(),
  contactName: z.string().trim().max(255).optional(),
  phone: z.string().trim().max(32).optional(),
  email: z.email().max(255).optional(),
  address: z.string().trim().max(2000).optional(),
  city: z.string().trim().max(120).optional(),
  province: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().max(20).optional(),
  creditLimit: numericSchema.default('0'),
  paymentTermDays: z.coerce.number().int().min(0).max(3650).default(0),
  status: customerStatusSchema.default('active'),
  notes: z.string().trim().max(2000).optional(),
});
const customerUpdateSchema = customerCreateSchema.omit({ merchantId: true }).partial();

export const wholesaleCustomerRoutes = new Hono<AppEnv>();

/* -------------------------------- Tiers ------------------------------- */

wholesaleCustomerRoutes.get(
  '/tiers',
  requirePermission('wholesale:read'),
  validate('query', tierListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(wholesaleTiers.merchantId, query.merchantId));
    if (query.status) conditions.push(eq(wholesaleTiers.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(ilike(wholesaleTiers.code, term), ilike(wholesaleTiers.name, term)) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: wholesaleTiers.id,
          merchantId: wholesaleTiers.merchantId,
          code: wholesaleTiers.code,
          name: wholesaleTiers.name,
          minOrderValue: wholesaleTiers.minOrderValue,
          discountPercent: wholesaleTiers.discountPercent,
          status: wholesaleTiers.status,
          createdAt: wholesaleTiers.createdAt,
        })
        .from(wholesaleTiers)
        .innerJoin(merchants, eq(merchants.id, wholesaleTiers.merchantId))
        .where(where)
        .orderBy(desc(wholesaleTiers.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(wholesaleTiers)
        .innerJoin(merchants, eq(merchants.id, wholesaleTiers.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleCustomerRoutes.post(
  '/tiers',
  requirePermission('wholesale:write'),
  validate('json', tierCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });

    const code = body.code ?? generateCode('TIR');
    const [existing] = await db
      .select({ id: wholesaleTiers.id })
      .from(wholesaleTiers)
      .where(and(eq(wholesaleTiers.merchantId, body.merchantId), eq(wholesaleTiers.code, code)))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode tier sudah digunakan');

    const [created] = await db
      .insert(wholesaleTiers)
      .values({
        merchantId: body.merchantId,
        code,
        name: body.name,
        minOrderValue: body.minOrderValue,
        discountPercent: body.discountPercent,
        status: body.status,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.tier.create',
      entityType: 'wholesale_tier',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleCustomerRoutes.patch(
  '/tiers/:id',
  requirePermission('wholesale:write'),
  validate('json', tierUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { tier } = await getTier(c.req.param('id'), user, permissions, { manage: true });
    if (body.code && body.code !== tier.code) {
      const [existing] = await db
        .select({ id: wholesaleTiers.id })
        .from(wholesaleTiers)
        .where(
          and(eq(wholesaleTiers.merchantId, tier.merchantId), eq(wholesaleTiers.code, body.code)),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode tier sudah digunakan');
    }
    const [updated] = await db
      .update(wholesaleTiers)
      .set(body)
      .where(eq(wholesaleTiers.id, tier.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.tier.update',
      entityType: 'wholesale_tier',
      entityId: tier.id,
      oldValues: { code: tier.code, status: tier.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleCustomerRoutes.delete(
  '/tiers/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { tier } = await getTier(c.req.param('id'), user, permissions, { manage: true });
    await db.delete(wholesaleTiers).where(eq(wholesaleTiers.id, tier.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.tier.delete',
      entityType: 'wholesale_tier',
      entityId: tier.id,
      oldValues: { code: tier.code, name: tier.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: tier.id, deleted: true });
  },
);

/* ----------------------------- Customers ------------------------------ */

wholesaleCustomerRoutes.get(
  '/customers',
  requirePermission('wholesale:read'),
  validate('query', customerListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(wholesaleCustomers.deletedAt)];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(wholesaleCustomers.merchantId, query.merchantId));
    if (query.tierId) conditions.push(eq(wholesaleCustomers.tierId, query.tierId));
    if (query.status) conditions.push(eq(wholesaleCustomers.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(wholesaleCustomers.code, term),
          ilike(wholesaleCustomers.name, term),
          ilike(wholesaleCustomers.businessName, term),
          ilike(wholesaleCustomers.contactName, term),
          ilike(wholesaleCustomers.email, term),
          ilike(wholesaleCustomers.phone, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: wholesaleCustomers.id,
          merchantId: wholesaleCustomers.merchantId,
          tierId: wholesaleCustomers.tierId,
          tierName: wholesaleTiers.name,
          code: wholesaleCustomers.code,
          name: wholesaleCustomers.name,
          businessName: wholesaleCustomers.businessName,
          contactName: wholesaleCustomers.contactName,
          phone: wholesaleCustomers.phone,
          email: wholesaleCustomers.email,
          city: wholesaleCustomers.city,
          province: wholesaleCustomers.province,
          creditLimit: wholesaleCustomers.creditLimit,
          paymentTermDays: wholesaleCustomers.paymentTermDays,
          status: wholesaleCustomers.status,
          createdAt: wholesaleCustomers.createdAt,
        })
        .from(wholesaleCustomers)
        .leftJoin(wholesaleTiers, eq(wholesaleTiers.id, wholesaleCustomers.tierId))
        .where(where)
        .orderBy(desc(wholesaleCustomers.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(wholesaleCustomers)
        .leftJoin(wholesaleTiers, eq(wholesaleTiers.id, wholesaleCustomers.tierId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleCustomerRoutes.post(
  '/customers',
  requirePermission('wholesale:write'),
  validate('json', customerCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });
    if (body.tierId) {
      const { tier } = await getTier(body.tierId, user, permissions);
      if (tier.merchantId !== body.merchantId) {
        throw ApiError.badRequest('Tier tidak berasal dari merchant yang sama');
      }
    }

    const code = body.code ?? generateCode('WSC');
    const [existing] = await db
      .select({ id: wholesaleCustomers.id })
      .from(wholesaleCustomers)
      .where(
        and(
          eq(wholesaleCustomers.merchantId, body.merchantId),
          eq(wholesaleCustomers.code, code),
          isNull(wholesaleCustomers.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode pelanggan grosir sudah digunakan');

    const [created] = await db
      .insert(wholesaleCustomers)
      .values({
        merchantId: body.merchantId,
        tierId: body.tierId ?? null,
        code,
        name: body.name,
        businessName: body.businessName ?? null,
        contactName: body.contactName ?? null,
        phone: body.phone ?? null,
        email: body.email ?? null,
        address: body.address ?? null,
        city: body.city ?? null,
        province: body.province ?? null,
        postalCode: body.postalCode ?? null,
        creditLimit: body.creditLimit,
        paymentTermDays: body.paymentTermDays,
        status: body.status,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.customer.create',
      entityType: 'wholesale_customer',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleCustomerRoutes.get(
  '/customers/:id',
  requirePermission('wholesale:read'),
  async (c) => {
    const { customer } = await getCustomer(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, customer);
  },
);

wholesaleCustomerRoutes.patch(
  '/customers/:id',
  requirePermission('wholesale:write'),
  validate('json', customerUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { customer } = await getCustomer(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (body.tierId) {
      const { tier } = await getTier(body.tierId, user, permissions);
      if (tier.merchantId !== customer.merchantId) {
        throw ApiError.badRequest('Tier tidak berasal dari merchant yang sama');
      }
    }
    if (body.code && body.code !== customer.code) {
      const [existing] = await db
        .select({ id: wholesaleCustomers.id })
        .from(wholesaleCustomers)
        .where(
          and(
            eq(wholesaleCustomers.merchantId, customer.merchantId),
            eq(wholesaleCustomers.code, body.code),
            isNull(wholesaleCustomers.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode pelanggan grosir sudah digunakan');
    }

    const [updated] = await db
      .update(wholesaleCustomers)
      .set(body)
      .where(eq(wholesaleCustomers.id, customer.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.customer.update',
      entityType: 'wholesale_customer',
      entityId: customer.id,
      oldValues: { code: customer.code, status: customer.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleCustomerRoutes.delete(
  '/customers/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { customer } = await getCustomer(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db
      .update(wholesaleCustomers)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(wholesaleCustomers.id, customer.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.customer.delete',
      entityType: 'wholesale_customer',
      entityId: customer.id,
      oldValues: { code: customer.code, name: customer.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: customer.id, deleted: true });
  },
);

wholesaleCustomerRoutes.get(
  '/customer-options',
  requirePermission('wholesale:read'),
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
      isNull(wholesaleCustomers.deletedAt),
      eq(wholesaleCustomers.status, 'active'),
    ];
    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(wholesaleCustomers.merchantId, query.merchantId));
    if (query.search) conditions.push(ilike(wholesaleCustomers.name, `%${query.search}%`));

    const rows = await db
      .select({
        id: wholesaleCustomers.id,
        merchantId: wholesaleCustomers.merchantId,
        code: wholesaleCustomers.code,
        name: wholesaleCustomers.name,
        tierId: wholesaleCustomers.tierId,
        paymentTermDays: wholesaleCustomers.paymentTermDays,
      })
      .from(wholesaleCustomers)
      .where(and(...conditions))
      .orderBy(asc(wholesaleCustomers.name))
      .limit(100);
    return ok(c, rows);
  },
);
