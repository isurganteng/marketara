import { and, asc, count, desc, eq, ilike, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  merchants,
  supplierProducts,
  wholesaleCustomers,
  wholesaleOrderItems,
  wholesaleOrders,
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
  assertSameMerchant,
  assertWholesaleAccess,
  getCustomer,
  getOrder,
  getSupplierProduct,
  lineTotal,
  numericSchema,
  percentageSchema,
  positiveNumericSchema,
  recalcOrderTotals,
  wholesaleScopeCondition,
} from './shared';

const orderStatusSchema = z.enum([
  'draft',
  'submitted',
  'confirmed',
  'processing',
  'shipped',
  'completed',
  'cancelled',
]);
const paymentStatusSchema = z.enum(['unpaid', 'partial', 'paid', 'refunded']);

const orderListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  customerId: z.uuid().optional(),
  status: orderStatusSchema.optional(),
  paymentStatus: paymentStatusSchema.optional(),
});

const orderItemInputSchema = z.object({
  supplierProductId: z.uuid().optional(),
  productId: z.uuid().optional(),
  skuId: z.uuid().optional(),
  description: z.string().trim().min(2).max(500),
  quantity: positiveNumericSchema,
  unitPrice: numericSchema,
  discountPercent: percentageSchema.default('0'),
  notes: z.string().trim().max(2000).optional(),
});

const orderCreateSchema = z.object({
  merchantId: z.uuid(),
  customerId: z.uuid(),
  orderNumber: z.string().trim().min(4).max(32).optional(),
  expectedAt: z.coerce.date().optional(),
  taxTotal: numericSchema.default('0'),
  shippingTotal: numericSchema.default('0'),
  notes: z.string().trim().max(2000).optional(),
  items: z.array(orderItemInputSchema).max(500).default([]),
});

const orderUpdateSchema = z.object({
  expectedAt: z.coerce.date().optional().nullable(),
  taxTotal: numericSchema.optional(),
  shippingTotal: numericSchema.optional(),
  paymentStatus: paymentStatusSchema.optional(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

const orderItemListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(100),
  orderId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
});

const orderItemUpdateSchema = z.object({
  description: z.string().trim().min(2).max(500).optional(),
  quantity: positiveNumericSchema.optional(),
  unitPrice: numericSchema.optional(),
  discountPercent: percentageSchema.optional(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

const TERMINAL_STATUSES = ['completed', 'cancelled'];

async function assertOrderEditable(orderId: string) {
  const [order] = await db
    .select({ status: wholesaleOrders.status })
    .from(wholesaleOrders)
    .where(eq(wholesaleOrders.id, orderId))
    .limit(1);
  if (!order) throw ApiError.notFound('Pesanan grosir tidak ditemukan');
  if (TERMINAL_STATUSES.includes(order.status)) {
    throw ApiError.conflict('Pesanan sudah selesai atau dibatalkan');
  }
  return order;
}

async function getOrderItem(id: string, user: AppEnv['Variables']['user'], permissions: Set<string>) {
  const [item] = await db
    .select()
    .from(wholesaleOrderItems)
    .where(eq(wholesaleOrderItems.id, id))
    .limit(1);
  if (!item) throw ApiError.notFound('Item pesanan tidak ditemukan');
  const { order } = await getOrder(item.orderId, user, permissions, { manage: true });
  return { item, order };
}

async function insertItems(
  orderId: string,
  merchantId: string,
  items: z.infer<typeof orderItemInputSchema>[],
) {
  for (const item of items) {
    if (item.supplierProductId) {
      const [product] = await db
        .select({ merchantId: supplierProducts.merchantId })
        .from(supplierProducts)
        .where(eq(supplierProducts.id, item.supplierProductId))
        .limit(1);
      if (!product || product.merchantId !== merchantId) {
        throw ApiError.badRequest('Produk supplier tidak berasal dari merchant yang sama');
      }
    }
    await db.insert(wholesaleOrderItems).values({
      orderId,
      supplierProductId: item.supplierProductId ?? null,
      productId: item.productId ?? null,
      skuId: item.skuId ?? null,
      description: item.description,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      discountPercent: item.discountPercent,
      lineTotal: lineTotal(item.quantity, item.unitPrice, item.discountPercent),
      notes: item.notes ?? null,
    });
  }
}

export const wholesaleOrderRoutes = new Hono<AppEnv>();

/* -------------------------------- Orders ------------------------------ */

wholesaleOrderRoutes.get(
  '/orders',
  requirePermission('wholesale:read'),
  validate('query', orderListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(wholesaleOrders.merchantId, query.merchantId));
    if (query.customerId) conditions.push(eq(wholesaleOrders.customerId, query.customerId));
    if (query.status) conditions.push(eq(wholesaleOrders.status, query.status));
    if (query.paymentStatus) {
      conditions.push(eq(wholesaleOrders.paymentStatus, query.paymentStatus));
    }
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(wholesaleOrders.orderNumber, term),
          ilike(wholesaleCustomers.name, term),
          ilike(wholesaleCustomers.businessName, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: wholesaleOrders.id,
          merchantId: wholesaleOrders.merchantId,
          customerId: wholesaleOrders.customerId,
          customerName: wholesaleCustomers.name,
          customerBusiness: wholesaleCustomers.businessName,
          orderNumber: wholesaleOrders.orderNumber,
          status: wholesaleOrders.status,
          paymentStatus: wholesaleOrders.paymentStatus,
          currency: wholesaleOrders.currency,
          subtotal: wholesaleOrders.subtotal,
          discountTotal: wholesaleOrders.discountTotal,
          taxTotal: wholesaleOrders.taxTotal,
          shippingTotal: wholesaleOrders.shippingTotal,
          grandTotal: wholesaleOrders.grandTotal,
          orderedAt: wholesaleOrders.orderedAt,
          expectedAt: wholesaleOrders.expectedAt,
          createdAt: wholesaleOrders.createdAt,
        })
        .from(wholesaleOrders)
        .innerJoin(wholesaleCustomers, eq(wholesaleCustomers.id, wholesaleOrders.customerId))
        .where(where)
        .orderBy(desc(wholesaleOrders.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(wholesaleOrders)
        .innerJoin(wholesaleCustomers, eq(wholesaleCustomers.id, wholesaleOrders.customerId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleOrderRoutes.post(
  '/orders',
  requirePermission('wholesale:write'),
  validate('json', orderCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });
    const { customer } = await getCustomer(body.customerId, user, permissions);
    await assertSameMerchant(body.merchantId, customer, 'Pelanggan grosir');

    const orderNumber = body.orderNumber ?? generateCode('WSO');
    const [existing] = await db
      .select({ id: wholesaleOrders.id })
      .from(wholesaleOrders)
      .where(eq(wholesaleOrders.orderNumber, orderNumber))
      .limit(1);
    if (existing) throw ApiError.conflict('Nomor pesanan grosir sudah digunakan');

    const [created] = await db
      .insert(wholesaleOrders)
      .values({
        merchantId: body.merchantId,
        customerId: body.customerId,
        orderNumber,
        status: 'draft',
        paymentStatus: 'unpaid',
        currency: 'IDR',
        taxTotal: body.taxTotal,
        shippingTotal: body.shippingTotal,
        expectedAt: body.expectedAt ?? null,
        notes: body.notes ?? null,
        createdBy: user.id,
      })
      .returning();

    await insertItems(created!.id, body.merchantId, body.items);
    await recalcOrderTotals(created!.id);

    const [fresh] = await db
      .select()
      .from(wholesaleOrders)
      .where(eq(wholesaleOrders.id, created!.id))
      .limit(1);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.order.create',
      entityType: 'wholesale_order',
      entityId: created!.id,
      newValues: { orderNumber: created!.orderNumber, customerId: created!.customerId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, fresh!, 201);
  },
);

wholesaleOrderRoutes.get(
  '/orders/:id',
  requirePermission('wholesale:read'),
  async (c) => {
    const { order } = await getOrder(c.req.param('id'), c.get('user'), c.get('permissions'));
    const [customer] = await db
      .select()
      .from(wholesaleCustomers)
      .where(eq(wholesaleCustomers.id, order.customerId))
      .limit(1);
    const items = await db
      .select()
      .from(wholesaleOrderItems)
      .where(eq(wholesaleOrderItems.orderId, order.id))
      .orderBy(asc(wholesaleOrderItems.createdAt));
    return ok(c, { ...order, customer: customer ?? null, items });
  },
);

wholesaleOrderRoutes.patch(
  '/orders/:id',
  requirePermission('wholesale:write'),
  validate('json', orderUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { order } = await getOrder(c.req.param('id'), user, permissions, { manage: true });
    if (order.status === 'cancelled') {
      throw ApiError.conflict('Pesanan yang dibatalkan tidak dapat diubah');
    }

    const [updated] = await db
      .update(wholesaleOrders)
      .set(body)
      .where(eq(wholesaleOrders.id, order.id))
      .returning();
    await recalcOrderTotals(order.id);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.order.update',
      entityType: 'wholesale_order',
      entityId: order.id,
      oldValues: { status: order.status, paymentStatus: order.paymentStatus },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const ACTIONS: Record<string, { from: string[]; to: string; field: string; label: string }> = {
  confirm: { from: ['draft', 'submitted'], to: 'confirmed', field: 'confirmedAt', label: 'dikonfirmasi' },
  process: { from: ['confirmed'], to: 'processing', field: 'confirmedAt', label: 'diproses' },
  ship: {
    from: ['confirmed', 'processing'],
    to: 'shipped',
    field: 'shippedAt',
    label: 'dikirim',
  },
  complete: { from: ['shipped'], to: 'completed', field: 'completedAt', label: 'selesai' },
  cancel: {
    from: ['draft', 'submitted', 'confirmed', 'processing'],
    to: 'cancelled',
    field: 'cancelledAt',
    label: 'dibatalkan',
  },
};

wholesaleOrderRoutes.post(
  '/orders/:id/:action',
  requirePermission('wholesale:write'),
  async (c) => {
    const action = c.req.param('action');
    const config = ACTIONS[action];
    if (!config) throw ApiError.notFound('Aksi pesanan tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { order } = await getOrder(c.req.param('id'), user, permissions, { manage: true });
    if (!config.from.includes(order.status)) {
      throw ApiError.conflict(`Pesanan tidak dapat ${config.label} pada status ${order.status}`);
    }

    const [updated] = await db
      .update(wholesaleOrders)
      .set({ status: config.to, [config.field]: new Date() } as never)
      .where(eq(wholesaleOrders.id, order.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `wholesale.order.${action}`,
      entityType: 'wholesale_order',
      entityId: order.id,
      oldValues: { status: order.status },
      newValues: { status: config.to },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------ Order items --------------------------- */

wholesaleOrderRoutes.get(
  '/order-items',
  requirePermission('wholesale:read'),
  validate('query', orderItemListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(wholesaleOrders.merchantId, query.merchantId));
    if (query.orderId) conditions.push(eq(wholesaleOrderItems.orderId, query.orderId));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: wholesaleOrderItems.id,
          orderId: wholesaleOrderItems.orderId,
          orderNumber: wholesaleOrders.orderNumber,
          supplierProductId: wholesaleOrderItems.supplierProductId,
          productName: supplierProducts.name,
          description: wholesaleOrderItems.description,
          quantity: wholesaleOrderItems.quantity,
          unitPrice: wholesaleOrderItems.unitPrice,
          discountPercent: wholesaleOrderItems.discountPercent,
          lineTotal: wholesaleOrderItems.lineTotal,
          createdAt: wholesaleOrderItems.createdAt,
        })
        .from(wholesaleOrderItems)
        .innerJoin(wholesaleOrders, eq(wholesaleOrders.id, wholesaleOrderItems.orderId))
        .leftJoin(
          supplierProducts,
          eq(supplierProducts.id, wholesaleOrderItems.supplierProductId),
        )
        .where(where)
        .orderBy(desc(wholesaleOrderItems.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(wholesaleOrderItems)
        .innerJoin(wholesaleOrders, eq(wholesaleOrders.id, wholesaleOrderItems.orderId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleOrderRoutes.post(
  '/order-items',
  requirePermission('wholesale:write'),
  validate('json', orderItemInputSchema.extend({ orderId: z.uuid() })),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { order } = await getOrder(body.orderId, user, permissions, { manage: true });
    await assertOrderEditable(order.id);
    if (body.supplierProductId) {
      const { supplierProduct } = await getSupplierProduct(
        body.supplierProductId,
        user,
        permissions,
      );
      await assertSameMerchant(order.merchantId, supplierProduct, 'Produk supplier');
    }

    const [created] = await db
      .insert(wholesaleOrderItems)
      .values({
        orderId: order.id,
        supplierProductId: body.supplierProductId ?? null,
        productId: body.productId ?? null,
        skuId: body.skuId ?? null,
        description: body.description,
        quantity: body.quantity,
        unitPrice: body.unitPrice,
        discountPercent: body.discountPercent,
        lineTotal: lineTotal(body.quantity, body.unitPrice, body.discountPercent),
        notes: body.notes ?? null,
      })
      .returning();
    await recalcOrderTotals(order.id);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.order_item.create',
      entityType: 'wholesale_order_item',
      entityId: created!.id,
      newValues: { orderId: order.id, description: created!.description },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleOrderRoutes.patch(
  '/order-items/:id',
  requirePermission('wholesale:write'),
  validate('json', orderItemUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { item, order } = await getOrderItem(c.req.param('id'), user, permissions);
    await assertOrderEditable(order.id);

    const quantity = body.quantity ?? item.quantity;
    const unitPrice = body.unitPrice ?? item.unitPrice;
    const discountPercent = body.discountPercent ?? item.discountPercent;
    const [updated] = await db
      .update(wholesaleOrderItems)
      .set({
        ...body,
        lineTotal: lineTotal(quantity, unitPrice, discountPercent),
      })
      .where(eq(wholesaleOrderItems.id, item.id))
      .returning();
    await recalcOrderTotals(order.id);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.order_item.update',
      entityType: 'wholesale_order_item',
      entityId: item.id,
      oldValues: { quantity: item.quantity, unitPrice: item.unitPrice },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleOrderRoutes.delete(
  '/order-items/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { item, order } = await getOrderItem(c.req.param('id'), user, permissions);
    await assertOrderEditable(order.id);
    await db.delete(wholesaleOrderItems).where(eq(wholesaleOrderItems.id, item.id));
    await recalcOrderTotals(order.id);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.order_item.delete',
      entityType: 'wholesale_order_item',
      entityId: item.id,
      oldValues: { description: item.description, lineTotal: item.lineTotal },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: item.id, deleted: true });
  },
);
