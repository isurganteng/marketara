import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  crossMerchantBundleItems,
  crossMerchantBundleOrders,
  crossMerchantBundles,
  merchants,
  productSkus,
  products,
  users,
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
  assertBundleAccess,
  assertCrossAccess,
  bundleOrderScopeCondition,
  bundleScopeCondition,
  crossMerchantScopeCondition,
  getBundle,
  getBundleItem,
  getBundleOrder,
  numericSchema,
  positiveNumericSchema,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const bundleStatusSchema = z.enum(['draft', 'active', 'paused', 'archived']);
const bundleOrderStatusSchema = z.enum([
  'pending',
  'confirmed',
  'processing',
  'completed',
  'cancelled',
]);

const bundleListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  curatorMerchantId: z.uuid().optional(),
  status: bundleStatusSchema.optional(),
});
const bundleCreateSchema = z.object({
  curatorMerchantId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  description: z.string().trim().max(4000).optional(),
  price: numericSchema.default('0'),
  currency: z.string().trim().length(3).default('IDR'),
  imageUrl: z.string().trim().max(512).optional(),
  status: bundleStatusSchema.default('draft'),
  startsAt: z.coerce.date().optional(),
  endsAt: z.coerce.date().optional(),
});
const bundleUpdateSchema = bundleCreateSchema.omit({ curatorMerchantId: true }).partial();

const bundleItemListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(100),
  bundleId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
});
const bundleItemCreateSchema = z.object({
  bundleId: z.uuid(),
  merchantId: z.uuid(),
  productId: z.uuid().optional(),
  skuId: z.uuid().optional(),
  name: z.string().trim().min(2).max(255),
  quantity: positiveNumericSchema.default('1'),
  unitPrice: numericSchema.default('0'),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});
const bundleItemUpdateSchema = bundleItemCreateSchema
  .omit({ bundleId: true, merchantId: true })
  .partial();

const bundleOrderListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  bundleId: z.uuid().optional(),
  status: bundleOrderStatusSchema.optional(),
});
const bundleOrderCreateSchema = z.object({
  bundleId: z.uuid(),
  customerName: z.string().trim().min(2).max(255),
  customerEmail: z.email().max(255).optional(),
  customerPhone: z.string().trim().max(32).optional(),
  quantity: z.coerce.number().int().min(1).max(10000).default(1),
  unitPrice: numericSchema.optional(),
  shippingAddress: z.string().trim().max(2000).optional(),
  notes: z.string().trim().max(2000).optional(),
});
const bundleOrderUpdateSchema = z.object({
  status: bundleOrderStatusSchema.optional(),
  customerName: z.string().trim().min(2).max(255).optional(),
  customerEmail: z.email().max(255).optional().nullable(),
  customerPhone: z.string().trim().max(32).optional().nullable(),
  shippingAddress: z.string().trim().max(2000).optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

async function assertCatalogRefs(
  merchantId: string,
  productId?: string | null,
  skuId?: string | null,
) {
  let resolvedProductId = productId ?? null;
  if (skuId) {
    const [sku] = await db
      .select({ productId: productSkus.productId })
      .from(productSkus)
      .where(eq(productSkus.id, skuId))
      .limit(1);
    if (!sku) throw ApiError.badRequest('SKU katalog tidak ditemukan');
    if (resolvedProductId && sku.productId !== resolvedProductId) {
      throw ApiError.badRequest('SKU tidak termasuk produk yang dipilih');
    }
    resolvedProductId = sku.productId;
  }
  if (resolvedProductId) {
    const [product] = await db
      .select({ id: products.id })
      .from(products)
      .where(
        and(
          eq(products.id, resolvedProductId),
          eq(products.merchantId, merchantId),
          isNull(products.deletedAt),
        ),
      )
      .limit(1);
    if (!product) throw ApiError.badRequest('Produk bukan milik merchant item bundel');
  }
}

export const crossBundleRoutes = new Hono<AppEnv>();

/* ------------------------------- Bundles ------------------------------ */

crossBundleRoutes.get(
  '/bundles',
  requirePermission('cross_commerce:read'),
  validate('query', bundleListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(crossMerchantBundles.deletedAt)];

    const scope = bundleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.curatorMerchantId) {
      conditions.push(eq(crossMerchantBundles.curatorMerchantId, query.curatorMerchantId));
    }
    if (query.status) conditions.push(eq(crossMerchantBundles.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(crossMerchantBundles.code, term),
          ilike(crossMerchantBundles.name, term),
          ilike(crossMerchantBundles.description, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: crossMerchantBundles.id,
          curatorMerchantId: crossMerchantBundles.curatorMerchantId,
          curatorName: merchants.businessName,
          code: crossMerchantBundles.code,
          name: crossMerchantBundles.name,
          description: crossMerchantBundles.description,
          price: crossMerchantBundles.price,
          currency: crossMerchantBundles.currency,
          imageUrl: crossMerchantBundles.imageUrl,
          status: crossMerchantBundles.status,
          startsAt: crossMerchantBundles.startsAt,
          endsAt: crossMerchantBundles.endsAt,
          createdAt: crossMerchantBundles.createdAt,
        })
        .from(crossMerchantBundles)
        .leftJoin(merchants, eq(merchants.id, crossMerchantBundles.curatorMerchantId))
        .where(where)
        .orderBy(desc(crossMerchantBundles.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(crossMerchantBundles).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossBundleRoutes.post(
  '/bundles',
  requirePermission('cross_commerce:write'),
  validate('json', bundleCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    if (body.curatorMerchantId) {
      await assertCrossAccess(body.curatorMerchantId, user, permissions, { manage: true });
    } else if (!permissions.has('*')) {
      throw ApiError.forbidden('Bundel global hanya dapat dibuat admin platform');
    }
    if (body.startsAt && body.endsAt && body.startsAt > body.endsAt) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }
    const code = body.code ?? generateCode('BND');
    const [existing] = await db
      .select({ id: crossMerchantBundles.id })
      .from(crossMerchantBundles)
      .where(and(eq(crossMerchantBundles.code, code), isNull(crossMerchantBundles.deletedAt)))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode bundel sudah digunakan');

    const [created] = await db
      .insert(crossMerchantBundles)
      .values({
        curatorMerchantId: body.curatorMerchantId ?? null,
        code,
        name: body.name,
        description: body.description ?? null,
        price: body.price,
        currency: body.currency,
        imageUrl: body.imageUrl ?? null,
        status: body.status,
        startsAt: body.startsAt ?? null,
        endsAt: body.endsAt ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle.create',
      entityType: 'cross_merchant_bundle',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossBundleRoutes.get(
  '/bundles/:id',
  requirePermission('cross_commerce:read'),
  async (c) => {
    const bundle = await getBundle(c.req.param('id'), c.get('user'), c.get('permissions'));
    const items = await db
      .select()
      .from(crossMerchantBundleItems)
      .where(eq(crossMerchantBundleItems.bundleId, bundle.id))
      .orderBy(asc(crossMerchantBundleItems.sortOrder));
    return ok(c, { ...bundle, items });
  },
);

crossBundleRoutes.patch(
  '/bundles/:id',
  requirePermission('cross_commerce:write'),
  validate('json', bundleUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const bundle = await getBundle(c.req.param('id'), user, permissions, { manage: true });
    const startsAt = body.startsAt ?? bundle.startsAt;
    const endsAt = body.endsAt ?? bundle.endsAt;
    if (startsAt && endsAt && startsAt > endsAt) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }
    if (body.code && body.code !== bundle.code) {
      const [existing] = await db
        .select({ id: crossMerchantBundles.id })
        .from(crossMerchantBundles)
        .where(
          and(
            eq(crossMerchantBundles.code, body.code),
            isNull(crossMerchantBundles.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode bundel sudah digunakan');
    }
    const [updated] = await db
      .update(crossMerchantBundles)
      .set(body)
      .where(eq(crossMerchantBundles.id, bundle.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle.update',
      entityType: 'cross_merchant_bundle',
      entityId: bundle.id,
      oldValues: { code: bundle.code, status: bundle.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

crossBundleRoutes.delete(
  '/bundles/:id',
  requirePermission('cross_commerce:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const bundle = await getBundle(c.req.param('id'), user, permissions, { manage: true });
    await db
      .update(crossMerchantBundles)
      .set({ deletedAt: new Date(), status: 'archived' })
      .where(eq(crossMerchantBundles.id, bundle.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle.delete',
      entityType: 'cross_merchant_bundle',
      entityId: bundle.id,
      oldValues: { code: bundle.code, name: bundle.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: bundle.id, deleted: true });
  },
);

/* ----------------------------- Bundle items --------------------------- */

crossBundleRoutes.get(
  '/bundle-items',
  requirePermission('cross_commerce:read'),
  validate('query', bundleItemListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(crossMerchantBundles.deletedAt)];

    const scope = bundleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.bundleId) conditions.push(eq(crossMerchantBundleItems.bundleId, query.bundleId));
    if (query.merchantId) {
      conditions.push(eq(crossMerchantBundleItems.merchantId, query.merchantId));
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: crossMerchantBundleItems.id,
          bundleId: crossMerchantBundleItems.bundleId,
          bundleName: crossMerchantBundles.name,
          merchantId: crossMerchantBundleItems.merchantId,
          merchantName: merchants.businessName,
          productId: crossMerchantBundleItems.productId,
          skuId: crossMerchantBundleItems.skuId,
          name: crossMerchantBundleItems.name,
          quantity: crossMerchantBundleItems.quantity,
          unitPrice: crossMerchantBundleItems.unitPrice,
          sortOrder: crossMerchantBundleItems.sortOrder,
        })
        .from(crossMerchantBundleItems)
        .innerJoin(
          crossMerchantBundles,
          eq(crossMerchantBundles.id, crossMerchantBundleItems.bundleId),
        )
        .innerJoin(merchants, eq(merchants.id, crossMerchantBundleItems.merchantId))
        .where(where)
        .orderBy(asc(crossMerchantBundleItems.sortOrder))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(crossMerchantBundleItems)
        .innerJoin(
          crossMerchantBundles,
          eq(crossMerchantBundles.id, crossMerchantBundleItems.bundleId),
        )
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossBundleRoutes.post(
  '/bundle-items',
  requirePermission('cross_commerce:write'),
  validate('json', bundleItemCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const bundle = await getBundle(body.bundleId, user, permissions, { manage: true });
    const [merchant] = await db
      .select({ id: merchants.id })
      .from(merchants)
      .where(and(eq(merchants.id, body.merchantId), isNull(merchants.deletedAt)))
      .limit(1);
    if (!merchant) throw ApiError.badRequest('Merchant item bundel tidak ditemukan');
    await assertCatalogRefs(body.merchantId, body.productId, body.skuId);

    const [created] = await db
      .insert(crossMerchantBundleItems)
      .values({
        bundleId: bundle.id,
        merchantId: body.merchantId,
        productId: body.productId ?? null,
        skuId: body.skuId ?? null,
        name: body.name,
        quantity: body.quantity,
        unitPrice: body.unitPrice,
        sortOrder: body.sortOrder,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle_item.create',
      entityType: 'cross_merchant_bundle_item',
      entityId: created!.id,
      newValues: { bundleId: bundle.id, merchantId: created!.merchantId, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossBundleRoutes.patch(
  '/bundle-items/:id',
  requirePermission('cross_commerce:write'),
  validate('json', bundleItemUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { item, bundle } = await getBundleItem(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (body.productId !== undefined || body.skuId !== undefined) {
      await assertCatalogRefs(
        item.merchantId,
        body.productId ?? item.productId,
        body.skuId ?? item.skuId,
      );
    }
    const [updated] = await db
      .update(crossMerchantBundleItems)
      .set(body)
      .where(eq(crossMerchantBundleItems.id, item.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle_item.update',
      entityType: 'cross_merchant_bundle_item',
      entityId: item.id,
      oldValues: { name: item.name, quantity: item.quantity },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    void bundle;
    return ok(c, updated!);
  },
);

crossBundleRoutes.delete(
  '/bundle-items/:id',
  requirePermission('cross_commerce:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { item } = await getBundleItem(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db
      .delete(crossMerchantBundleItems)
      .where(eq(crossMerchantBundleItems.id, item.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle_item.delete',
      entityType: 'cross_merchant_bundle_item',
      entityId: item.id,
      oldValues: { name: item.name, bundleId: item.bundleId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: item.id, deleted: true });
  },
);

/* ---------------------------- Bundle orders --------------------------- */

crossBundleRoutes.get(
  '/bundle-orders',
  requirePermission('cross_commerce:read'),
  validate('query', bundleOrderListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = bundleOrderScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.bundleId) conditions.push(eq(crossMerchantBundleOrders.bundleId, query.bundleId));
    if (query.status) conditions.push(eq(crossMerchantBundleOrders.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(crossMerchantBundleOrders.orderNumber, term),
          ilike(crossMerchantBundleOrders.customerName, term),
          ilike(crossMerchantBundleOrders.customerEmail, term),
          ilike(crossMerchantBundles.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: crossMerchantBundleOrders.id,
          bundleId: crossMerchantBundleOrders.bundleId,
          bundleName: crossMerchantBundles.name,
          curatorMerchantId: crossMerchantBundleOrders.curatorMerchantId,
          curatorName: merchants.businessName,
          orderNumber: crossMerchantBundleOrders.orderNumber,
          customerName: crossMerchantBundleOrders.customerName,
          customerEmail: crossMerchantBundleOrders.customerEmail,
          customerPhone: crossMerchantBundleOrders.customerPhone,
          quantity: crossMerchantBundleOrders.quantity,
          unitPrice: crossMerchantBundleOrders.unitPrice,
          total: crossMerchantBundleOrders.total,
          currency: crossMerchantBundleOrders.currency,
          status: crossMerchantBundleOrders.status,
          createdAt: crossMerchantBundleOrders.createdAt,
        })
        .from(crossMerchantBundleOrders)
        .innerJoin(
          crossMerchantBundles,
          eq(crossMerchantBundles.id, crossMerchantBundleOrders.bundleId),
        )
        .leftJoin(merchants, eq(merchants.id, crossMerchantBundleOrders.curatorMerchantId))
        .where(where)
        .orderBy(desc(crossMerchantBundleOrders.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(crossMerchantBundleOrders)
        .innerJoin(
          crossMerchantBundles,
          eq(crossMerchantBundles.id, crossMerchantBundleOrders.bundleId),
        )
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

crossBundleRoutes.post(
  '/bundle-orders',
  requirePermission('cross_commerce:write'),
  validate('json', bundleOrderCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const bundle = await getBundle(body.bundleId, user, permissions);
    if (bundle.status !== 'active') {
      throw ApiError.conflict('Bundel belum aktif untuk dipesan');
    }
    const unitPrice = body.unitPrice ?? bundle.price;
    const total = (Number(unitPrice) * body.quantity).toFixed(2);

    const [created] = await db
      .insert(crossMerchantBundleOrders)
      .values({
        bundleId: bundle.id,
        curatorMerchantId: bundle.curatorMerchantId,
        orderNumber: generateCode('BOR'),
        customerName: body.customerName,
        customerEmail: body.customerEmail ?? null,
        customerPhone: body.customerPhone ?? null,
        quantity: body.quantity,
        unitPrice,
        total,
        currency: bundle.currency,
        shippingAddress: body.shippingAddress ?? null,
        notes: body.notes ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle_order.create',
      entityType: 'cross_merchant_bundle_order',
      entityId: created!.id,
      newValues: { orderNumber: created!.orderNumber, total: created!.total },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

crossBundleRoutes.get(
  '/bundle-orders/:id',
  requirePermission('cross_commerce:read'),
  async (c) => {
    const order = await getBundleOrder(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, order);
  },
);

crossBundleRoutes.patch(
  '/bundle-orders/:id',
  requirePermission('cross_commerce:write'),
  validate('json', bundleOrderUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const order = await getBundleOrder(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (order.status === 'completed' && body.status && body.status !== 'completed') {
      throw ApiError.conflict('Pesanan selesai tidak dapat diubah statusnya');
    }
    await assertBundleAccess(
      { curatorMerchantId: order.curatorMerchantId },
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(crossMerchantBundleOrders)
      .set(body)
      .where(eq(crossMerchantBundleOrders.id, order.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'cross_commerce.bundle_order.update',
      entityType: 'cross_merchant_bundle_order',
      entityId: order.id,
      oldValues: { status: order.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const ORDER_ACTIONS: Record<string, string> = {
  confirm: 'confirmed',
  process: 'processing',
  complete: 'completed',
  cancel: 'cancelled',
};

crossBundleRoutes.post(
  '/bundle-orders/:id/:action',
  requirePermission('cross_commerce:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = ORDER_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi pesanan bundel tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const order = await getBundleOrder(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const transitions: Record<string, string[]> = {
      confirmed: ['pending'],
      processing: ['confirmed'],
      completed: ['processing', 'confirmed'],
      cancelled: ['pending', 'confirmed', 'processing'],
    };
    if (!transitions[status]?.includes(order.status)) {
      throw ApiError.conflict(`Pesanan tidak dapat diubah ke status ${status}`);
    }
    const [updated] = await db
      .update(crossMerchantBundleOrders)
      .set({ status: status as never })
      .where(eq(crossMerchantBundleOrders.id, order.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `cross_commerce.bundle_order.${action}`,
      entityType: 'cross_merchant_bundle_order',
      entityId: order.id,
      oldValues: { status: order.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);
