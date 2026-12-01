import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  merchants,
  productSkus,
  products,
  supplierContacts,
  supplierDocuments,
  supplierPriceListItems,
  supplierPriceLists,
  supplierProducts,
  suppliers,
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
  dateOnlySchema,
  getPriceList,
  getPriceListItem,
  getSupplier,
  getSupplierContact,
  getSupplierDocument,
  getSupplierProduct,
  numericSchema,
  percentageSchema,
  positiveNumericSchema,
  wholesaleScopeCondition,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');

const contactRoleSchema = z.enum([
  'primary',
  'sales',
  'finance',
  'operations',
  'support',
  'other',
]);
const documentTypeSchema = z.enum([
  'legality',
  'tax',
  'certification',
  'insurance',
  'contract',
  'other',
]);
const documentStatusSchema = z.enum(['valid', 'expiring', 'expired', 'revoked']);
const supplierProductStatusSchema = z.enum(['active', 'inactive', 'discontinued']);
const priceListStatusSchema = z.enum(['draft', 'active', 'expired', 'inactive']);

const contactListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  supplierId: z.uuid().optional(),
  role: contactRoleSchema.optional(),
});
const contactCreateSchema = z.object({
  merchantId: z.uuid(),
  supplierId: z.uuid(),
  name: z.string().trim().min(2).max(255),
  role: contactRoleSchema.default('other'),
  position: z.string().trim().max(120).optional(),
  email: z.email().max(255).optional(),
  phone: z.string().trim().max(32).optional(),
  isPrimary: z.boolean().default(false),
  notes: z.string().trim().max(2000).optional(),
});
const contactUpdateSchema = contactCreateSchema
  .omit({ merchantId: true, supplierId: true })
  .partial();

const documentListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  supplierId: z.uuid().optional(),
  documentType: documentTypeSchema.optional(),
  status: documentStatusSchema.optional(),
});
const documentCreateSchema = z.object({
  merchantId: z.uuid(),
  supplierId: z.uuid(),
  documentType: documentTypeSchema.default('legality'),
  documentNumber: z.string().trim().max(128).optional(),
  title: z.string().trim().min(2).max(255),
  issuedAt: dateOnlySchema.optional(),
  expiresAt: dateOnlySchema.optional(),
  fileUrl: z.string().trim().max(512).optional(),
  status: documentStatusSchema.default('valid'),
  notes: z.string().trim().max(2000).optional(),
});
const documentUpdateSchema = documentCreateSchema
  .omit({ merchantId: true, supplierId: true })
  .partial();

const supplierProductListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  supplierId: z.uuid().optional(),
  status: supplierProductStatusSchema.optional(),
});
const supplierProductCreateSchema = z.object({
  merchantId: z.uuid(),
  supplierId: z.uuid(),
  productId: z.uuid().optional(),
  skuId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  category: z.string().trim().max(120).optional(),
  unit: z.string().trim().max(32).default('pcs'),
  basePrice: numericSchema.default('0'),
  currency: z.string().trim().length(3).default('IDR'),
  minOrderQuantity: positiveNumericSchema.default('1'),
  leadTimeDays: z.coerce.number().int().min(0).max(3650).optional(),
  status: supplierProductStatusSchema.default('active'),
  notes: z.string().trim().max(2000).optional(),
});
const supplierProductUpdateSchema = supplierProductCreateSchema
  .omit({ merchantId: true, supplierId: true })
  .partial();

const priceListListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  supplierId: z.uuid().optional(),
  status: priceListStatusSchema.optional(),
});
const priceListCreateSchema = z.object({
  merchantId: z.uuid(),
  supplierId: z.uuid(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  currency: z.string().trim().length(3).default('IDR'),
  validFrom: dateOnlySchema.optional(),
  validTo: dateOnlySchema.optional(),
  status: priceListStatusSchema.default('draft'),
  notes: z.string().trim().max(2000).optional(),
});
const priceListUpdateSchema = priceListCreateSchema
  .omit({ merchantId: true, supplierId: true })
  .partial();

const priceItemListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  priceListId: z.uuid().optional(),
  supplierProductId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
});
const priceItemCreateSchema = z.object({
  priceListId: z.uuid(),
  supplierProductId: z.uuid(),
  minQuantity: positiveNumericSchema.default('1'),
  unitPrice: numericSchema,
  discountPercent: percentageSchema.default('0'),
  notes: z.string().trim().max(2000).optional(),
});
const priceItemUpdateSchema = z.object({
  minQuantity: positiveNumericSchema.optional(),
  unitPrice: numericSchema.optional(),
  discountPercent: percentageSchema.optional(),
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
    if (!product) throw ApiError.badRequest('Produk katalog bukan milik merchant ini');
  }
  return resolvedProductId;
}

export const wholesaleSupplierRoutes = new Hono<AppEnv>();

/* ------------------------------ Supplier list ------------------------- */

wholesaleSupplierRoutes.get(
  '/supplier-options',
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
    const conditions: SQL[] = [isNull(suppliers.deletedAt), eq(suppliers.status, 'active')];
    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(suppliers.merchantId, query.merchantId));
    if (query.search) conditions.push(ilike(suppliers.name, `%${query.search}%`));
    const rows = await db
      .select({
        id: suppliers.id,
        merchantId: suppliers.merchantId,
        code: suppliers.code,
        name: suppliers.name,
      })
      .from(suppliers)
      .where(and(...conditions))
      .orderBy(asc(suppliers.name))
      .limit(100);
    return ok(c, rows);
  },
);

/* ------------------------------- Contacts ----------------------------- */

wholesaleSupplierRoutes.get(
  '/supplier-contacts',
  requirePermission('wholesale:read'),
  validate('query', contactListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierContacts.merchantId, query.merchantId));
    if (query.supplierId) conditions.push(eq(supplierContacts.supplierId, query.supplierId));
    if (query.role) conditions.push(eq(supplierContacts.role, query.role));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(supplierContacts.name, term),
          ilike(supplierContacts.email, term),
          ilike(supplierContacts.phone, term),
          ilike(supplierContacts.position, term),
          ilike(suppliers.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: supplierContacts.id,
          merchantId: supplierContacts.merchantId,
          supplierId: supplierContacts.supplierId,
          supplierName: suppliers.name,
          name: supplierContacts.name,
          role: supplierContacts.role,
          position: supplierContacts.position,
          email: supplierContacts.email,
          phone: supplierContacts.phone,
          isPrimary: supplierContacts.isPrimary,
          createdAt: supplierContacts.createdAt,
        })
        .from(supplierContacts)
        .innerJoin(suppliers, eq(suppliers.id, supplierContacts.supplierId))
        .where(where)
        .orderBy(desc(supplierContacts.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(supplierContacts)
        .innerJoin(suppliers, eq(suppliers.id, supplierContacts.supplierId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleSupplierRoutes.post(
  '/supplier-contacts',
  requirePermission('wholesale:write'),
  validate('json', contactCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });
    const { supplier } = await getSupplier(body.supplierId, user, permissions);
    await assertSameMerchant(body.merchantId, supplier, 'Supplier');
    if (body.isPrimary) {
      await db
        .update(supplierContacts)
        .set({ isPrimary: false })
        .where(eq(supplierContacts.supplierId, body.supplierId));
    }

    const [created] = await db
      .insert(supplierContacts)
      .values({
        merchantId: body.merchantId,
        supplierId: body.supplierId,
        name: body.name,
        role: body.role,
        position: body.position ?? null,
        email: body.email ?? null,
        phone: body.phone ?? null,
        isPrimary: body.isPrimary,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_contact.create',
      entityType: 'supplier_contact',
      entityId: created!.id,
      newValues: { name: created!.name, supplierId: created!.supplierId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleSupplierRoutes.patch(
  '/supplier-contacts/:id',
  requirePermission('wholesale:write'),
  validate('json', contactUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { contact } = await getSupplierContact(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (body.isPrimary) {
      await db
        .update(supplierContacts)
        .set({ isPrimary: false })
        .where(eq(supplierContacts.supplierId, contact.supplierId));
    }
    const [updated] = await db
      .update(supplierContacts)
      .set(body)
      .where(eq(supplierContacts.id, contact.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_contact.update',
      entityType: 'supplier_contact',
      entityId: contact.id,
      oldValues: { name: contact.name, isPrimary: contact.isPrimary },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleSupplierRoutes.delete(
  '/supplier-contacts/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { contact } = await getSupplierContact(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db.delete(supplierContacts).where(eq(supplierContacts.id, contact.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_contact.delete',
      entityType: 'supplier_contact',
      entityId: contact.id,
      oldValues: { name: contact.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: contact.id, deleted: true });
  },
);

/* ------------------------------ Documents ----------------------------- */

wholesaleSupplierRoutes.get(
  '/supplier-documents',
  requirePermission('wholesale:read'),
  validate('query', documentListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierDocuments.merchantId, query.merchantId));
    if (query.supplierId) conditions.push(eq(supplierDocuments.supplierId, query.supplierId));
    if (query.documentType) {
      conditions.push(eq(supplierDocuments.documentType, query.documentType));
    }
    if (query.status) conditions.push(eq(supplierDocuments.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(supplierDocuments.title, term),
          ilike(supplierDocuments.documentNumber, term),
          ilike(suppliers.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: supplierDocuments.id,
          merchantId: supplierDocuments.merchantId,
          supplierId: supplierDocuments.supplierId,
          supplierName: suppliers.name,
          documentType: supplierDocuments.documentType,
          documentNumber: supplierDocuments.documentNumber,
          title: supplierDocuments.title,
          issuedAt: supplierDocuments.issuedAt,
          expiresAt: supplierDocuments.expiresAt,
          fileUrl: supplierDocuments.fileUrl,
          status: supplierDocuments.status,
          createdAt: supplierDocuments.createdAt,
        })
        .from(supplierDocuments)
        .innerJoin(suppliers, eq(suppliers.id, supplierDocuments.supplierId))
        .where(where)
        .orderBy(desc(supplierDocuments.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(supplierDocuments)
        .innerJoin(suppliers, eq(suppliers.id, supplierDocuments.supplierId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleSupplierRoutes.post(
  '/supplier-documents',
  requirePermission('wholesale:write'),
  validate('json', documentCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });
    const { supplier } = await getSupplier(body.supplierId, user, permissions);
    await assertSameMerchant(body.merchantId, supplier, 'Supplier');

    const [created] = await db
      .insert(supplierDocuments)
      .values({
        merchantId: body.merchantId,
        supplierId: body.supplierId,
        documentType: body.documentType,
        documentNumber: body.documentNumber ?? null,
        title: body.title,
        issuedAt: body.issuedAt ?? null,
        expiresAt: body.expiresAt ?? null,
        fileUrl: body.fileUrl ?? null,
        status: body.status,
        notes: body.notes ?? null,
        uploadedBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_document.create',
      entityType: 'supplier_document',
      entityId: created!.id,
      newValues: { title: created!.title, supplierId: created!.supplierId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleSupplierRoutes.patch(
  '/supplier-documents/:id',
  requirePermission('wholesale:write'),
  validate('json', documentUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { document } = await getSupplierDocument(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(supplierDocuments)
      .set(body)
      .where(eq(supplierDocuments.id, document.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_document.update',
      entityType: 'supplier_document',
      entityId: document.id,
      oldValues: { title: document.title, status: document.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleSupplierRoutes.delete(
  '/supplier-documents/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { document } = await getSupplierDocument(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db.delete(supplierDocuments).where(eq(supplierDocuments.id, document.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_document.delete',
      entityType: 'supplier_document',
      entityId: document.id,
      oldValues: { title: document.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: document.id, deleted: true });
  },
);

/* --------------------------- Supplier products ------------------------ */

wholesaleSupplierRoutes.get(
  '/supplier-products',
  requirePermission('wholesale:read'),
  validate('query', supplierProductListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(supplierProducts.deletedAt)];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierProducts.merchantId, query.merchantId));
    if (query.supplierId) conditions.push(eq(supplierProducts.supplierId, query.supplierId));
    if (query.status) conditions.push(eq(supplierProducts.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(supplierProducts.code, term),
          ilike(supplierProducts.name, term),
          ilike(supplierProducts.category, term),
          ilike(suppliers.name, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: supplierProducts.id,
          merchantId: supplierProducts.merchantId,
          supplierId: supplierProducts.supplierId,
          supplierName: suppliers.name,
          productId: supplierProducts.productId,
          skuId: supplierProducts.skuId,
          code: supplierProducts.code,
          name: supplierProducts.name,
          category: supplierProducts.category,
          unit: supplierProducts.unit,
          basePrice: supplierProducts.basePrice,
          currency: supplierProducts.currency,
          minOrderQuantity: supplierProducts.minOrderQuantity,
          leadTimeDays: supplierProducts.leadTimeDays,
          status: supplierProducts.status,
          createdAt: supplierProducts.createdAt,
        })
        .from(supplierProducts)
        .innerJoin(suppliers, eq(suppliers.id, supplierProducts.supplierId))
        .where(where)
        .orderBy(desc(supplierProducts.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(supplierProducts)
        .innerJoin(suppliers, eq(suppliers.id, supplierProducts.supplierId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleSupplierRoutes.post(
  '/supplier-products',
  requirePermission('wholesale:write'),
  validate('json', supplierProductCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });
    const { supplier } = await getSupplier(body.supplierId, user, permissions);
    await assertSameMerchant(body.merchantId, supplier, 'Supplier');
    await assertCatalogRefs(body.merchantId, body.productId, body.skuId);

    const code = body.code ?? generateCode('SPR');
    const [existing] = await db
      .select({ id: supplierProducts.id })
      .from(supplierProducts)
      .where(
        and(
          eq(supplierProducts.supplierId, body.supplierId),
          eq(supplierProducts.code, code),
          isNull(supplierProducts.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode produk supplier sudah digunakan');

    const [created] = await db
      .insert(supplierProducts)
      .values({
        merchantId: body.merchantId,
        supplierId: body.supplierId,
        productId: body.productId ?? null,
        skuId: body.skuId ?? null,
        code,
        name: body.name,
        category: body.category ?? null,
        unit: body.unit,
        basePrice: body.basePrice,
        currency: body.currency,
        minOrderQuantity: body.minOrderQuantity,
        leadTimeDays: body.leadTimeDays ?? null,
        status: body.status,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_product.create',
      entityType: 'supplier_product',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleSupplierRoutes.get(
  '/supplier-products/:id',
  requirePermission('wholesale:read'),
  async (c) => {
    const { supplierProduct } = await getSupplierProduct(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, supplierProduct);
  },
);

wholesaleSupplierRoutes.patch(
  '/supplier-products/:id',
  requirePermission('wholesale:write'),
  validate('json', supplierProductUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { supplierProduct } = await getSupplierProduct(
      c.req.param('id'),
      user,
      permissions,
      { manage: true },
    );
    if (body.productId !== undefined || body.skuId !== undefined) {
      await assertCatalogRefs(
        supplierProduct.merchantId,
        body.productId ?? supplierProduct.productId,
        body.skuId ?? supplierProduct.skuId,
      );
    }
    if (body.code && body.code !== supplierProduct.code) {
      const [existing] = await db
        .select({ id: supplierProducts.id })
        .from(supplierProducts)
        .where(
          and(
            eq(supplierProducts.supplierId, supplierProduct.supplierId),
            eq(supplierProducts.code, body.code),
            isNull(supplierProducts.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode produk supplier sudah digunakan');
    }

    const [updated] = await db
      .update(supplierProducts)
      .set(body)
      .where(eq(supplierProducts.id, supplierProduct.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_product.update',
      entityType: 'supplier_product',
      entityId: supplierProduct.id,
      oldValues: { code: supplierProduct.code, status: supplierProduct.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleSupplierRoutes.delete(
  '/supplier-products/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { supplierProduct } = await getSupplierProduct(
      c.req.param('id'),
      user,
      permissions,
      { manage: true },
    );
    await db
      .update(supplierProducts)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(supplierProducts.id, supplierProduct.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.supplier_product.delete',
      entityType: 'supplier_product',
      entityId: supplierProduct.id,
      oldValues: { code: supplierProduct.code, name: supplierProduct.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: supplierProduct.id, deleted: true });
  },
);

wholesaleSupplierRoutes.get(
  '/supplier-product-options',
  requirePermission('wholesale:read'),
  validate(
    'query',
    z.object({
      merchantId: z.uuid().optional(),
      supplierId: z.uuid().optional(),
      search: z.string().trim().max(100).optional(),
    }),
  ),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conditions: SQL[] = [
      isNull(supplierProducts.deletedAt),
      eq(supplierProducts.status, 'active'),
    ];
    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierProducts.merchantId, query.merchantId));
    if (query.supplierId) conditions.push(eq(supplierProducts.supplierId, query.supplierId));
    if (query.search) conditions.push(ilike(supplierProducts.name, `%${query.search}%`));

    const rows = await db
      .select({
        id: supplierProducts.id,
        merchantId: supplierProducts.merchantId,
        supplierId: supplierProducts.supplierId,
        code: supplierProducts.code,
        name: supplierProducts.name,
        unit: supplierProducts.unit,
        basePrice: supplierProducts.basePrice,
      })
      .from(supplierProducts)
      .where(and(...conditions))
      .orderBy(asc(supplierProducts.name))
      .limit(100);
    return ok(c, rows);
  },
);

/* ------------------------------ Price lists --------------------------- */

wholesaleSupplierRoutes.get(
  '/price-lists',
  requirePermission('wholesale:read'),
  validate('query', priceListListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierPriceLists.merchantId, query.merchantId));
    if (query.supplierId) conditions.push(eq(supplierPriceLists.supplierId, query.supplierId));
    if (query.status) conditions.push(eq(supplierPriceLists.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(supplierPriceLists.code, term),
          ilike(supplierPriceLists.name, term),
          ilike(suppliers.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: supplierPriceLists.id,
          merchantId: supplierPriceLists.merchantId,
          supplierId: supplierPriceLists.supplierId,
          supplierName: suppliers.name,
          code: supplierPriceLists.code,
          name: supplierPriceLists.name,
          currency: supplierPriceLists.currency,
          validFrom: supplierPriceLists.validFrom,
          validTo: supplierPriceLists.validTo,
          status: supplierPriceLists.status,
          createdAt: supplierPriceLists.createdAt,
        })
        .from(supplierPriceLists)
        .innerJoin(suppliers, eq(suppliers.id, supplierPriceLists.supplierId))
        .where(where)
        .orderBy(desc(supplierPriceLists.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(supplierPriceLists)
        .innerJoin(suppliers, eq(suppliers.id, supplierPriceLists.supplierId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleSupplierRoutes.post(
  '/price-lists',
  requirePermission('wholesale:write'),
  validate('json', priceListCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertWholesaleAccess(body.merchantId, user, permissions, { manage: true });
    const { supplier } = await getSupplier(body.supplierId, user, permissions);
    await assertSameMerchant(body.merchantId, supplier, 'Supplier');
    if (body.validFrom && body.validTo && body.validFrom > body.validTo) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }

    const code = body.code ?? generateCode('PRL');
    const [existing] = await db
      .select({ id: supplierPriceLists.id })
      .from(supplierPriceLists)
      .where(
        and(
          eq(supplierPriceLists.supplierId, body.supplierId),
          eq(supplierPriceLists.code, code),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode price list sudah digunakan');

    const [created] = await db
      .insert(supplierPriceLists)
      .values({
        merchantId: body.merchantId,
        supplierId: body.supplierId,
        code,
        name: body.name,
        currency: body.currency,
        validFrom: body.validFrom ?? null,
        validTo: body.validTo ?? null,
        status: body.status,
        notes: body.notes ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.price_list.create',
      entityType: 'supplier_price_list',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleSupplierRoutes.get(
  '/price-lists/:id',
  requirePermission('wholesale:read'),
  async (c) => {
    const { priceList } = await getPriceList(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    const items = await db
      .select()
      .from(supplierPriceListItems)
      .where(eq(supplierPriceListItems.priceListId, priceList.id))
      .orderBy(asc(supplierPriceListItems.minQuantity));
    return ok(c, { ...priceList, items });
  },
);

wholesaleSupplierRoutes.patch(
  '/price-lists/:id',
  requirePermission('wholesale:write'),
  validate('json', priceListUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { priceList } = await getPriceList(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const validFrom = body.validFrom ?? priceList.validFrom;
    const validTo = body.validTo ?? priceList.validTo;
    if (validFrom && validTo && validFrom > validTo) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }
    if (body.code && body.code !== priceList.code) {
      const [existing] = await db
        .select({ id: supplierPriceLists.id })
        .from(supplierPriceLists)
        .where(
          and(
            eq(supplierPriceLists.supplierId, priceList.supplierId),
            eq(supplierPriceLists.code, body.code),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode price list sudah digunakan');
    }

    const [updated] = await db
      .update(supplierPriceLists)
      .set(body)
      .where(eq(supplierPriceLists.id, priceList.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.price_list.update',
      entityType: 'supplier_price_list',
      entityId: priceList.id,
      oldValues: { code: priceList.code, status: priceList.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleSupplierRoutes.delete(
  '/price-lists/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { priceList } = await getPriceList(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db.delete(supplierPriceLists).where(eq(supplierPriceLists.id, priceList.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.price_list.delete',
      entityType: 'supplier_price_list',
      entityId: priceList.id,
      oldValues: { code: priceList.code, name: priceList.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: priceList.id, deleted: true });
  },
);

wholesaleSupplierRoutes.get(
  '/price-list-options',
  requirePermission('wholesale:read'),
  validate(
    'query',
    z.object({
      merchantId: z.uuid().optional(),
      supplierId: z.uuid().optional(),
    }),
  ),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conditions: SQL[] = [];
    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierPriceLists.merchantId, query.merchantId));
    if (query.supplierId) conditions.push(eq(supplierPriceLists.supplierId, query.supplierId));
    const where = conditions.length ? and(...conditions) : undefined;

    const rows = await db
      .select({
        id: supplierPriceLists.id,
        merchantId: supplierPriceLists.merchantId,
        supplierId: supplierPriceLists.supplierId,
        code: supplierPriceLists.code,
        name: supplierPriceLists.name,
        status: supplierPriceLists.status,
      })
      .from(supplierPriceLists)
      .where(where)
      .orderBy(asc(supplierPriceLists.name))
      .limit(100);
    return ok(c, rows);
  },
);

/* ---------------------------- Price list items ------------------------ */

wholesaleSupplierRoutes.get(
  '/price-list-items',
  requirePermission('wholesale:read'),
  validate('query', priceItemListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = wholesaleScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(supplierPriceLists.merchantId, query.merchantId));
    if (query.priceListId) {
      conditions.push(eq(supplierPriceListItems.priceListId, query.priceListId));
    }
    if (query.supplierProductId) {
      conditions.push(
        eq(supplierPriceListItems.supplierProductId, query.supplierProductId),
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: supplierPriceListItems.id,
          priceListId: supplierPriceListItems.priceListId,
          priceListName: supplierPriceLists.name,
          supplierProductId: supplierPriceListItems.supplierProductId,
          productName: supplierProducts.name,
          productCode: supplierProducts.code,
          minQuantity: supplierPriceListItems.minQuantity,
          unitPrice: supplierPriceListItems.unitPrice,
          discountPercent: supplierPriceListItems.discountPercent,
          createdAt: supplierPriceListItems.createdAt,
        })
        .from(supplierPriceListItems)
        .innerJoin(
          supplierPriceLists,
          eq(supplierPriceLists.id, supplierPriceListItems.priceListId),
        )
        .innerJoin(
          supplierProducts,
          eq(supplierProducts.id, supplierPriceListItems.supplierProductId),
        )
        .where(where)
        .orderBy(desc(supplierPriceListItems.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(supplierPriceListItems)
        .innerJoin(
          supplierPriceLists,
          eq(supplierPriceLists.id, supplierPriceListItems.priceListId),
        )
        .innerJoin(
          supplierProducts,
          eq(supplierProducts.id, supplierPriceListItems.supplierProductId),
        )
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

wholesaleSupplierRoutes.post(
  '/price-list-items',
  requirePermission('wholesale:write'),
  validate('json', priceItemCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { priceList } = await getPriceList(body.priceListId, user, permissions, {
      manage: true,
    });
    const { supplierProduct } = await getSupplierProduct(
      body.supplierProductId,
      user,
      permissions,
    );
    if (supplierProduct.supplierId !== priceList.supplierId) {
      throw ApiError.badRequest('Produk bukan milik supplier price list ini');
    }

    const [existing] = await db
      .select({ id: supplierPriceListItems.id })
      .from(supplierPriceListItems)
      .where(
        and(
          eq(supplierPriceListItems.priceListId, body.priceListId),
          eq(supplierPriceListItems.supplierProductId, body.supplierProductId),
          eq(supplierPriceListItems.minQuantity, body.minQuantity),
        ),
      )
      .limit(1);
    if (existing) {
      throw ApiError.conflict('Harga untuk produk dan kuantitas minimum ini sudah ada');
    }

    const [created] = await db
      .insert(supplierPriceListItems)
      .values({
        priceListId: body.priceListId,
        supplierProductId: body.supplierProductId,
        minQuantity: body.minQuantity,
        unitPrice: body.unitPrice,
        discountPercent: body.discountPercent,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.price_list_item.create',
      entityType: 'supplier_price_list_item',
      entityId: created!.id,
      newValues: {
        priceListId: created!.priceListId,
        supplierProductId: created!.supplierProductId,
      },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

wholesaleSupplierRoutes.patch(
  '/price-list-items/:id',
  requirePermission('wholesale:write'),
  validate('json', priceItemUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { item } = await getPriceListItem(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(supplierPriceListItems)
      .set(body)
      .where(eq(supplierPriceListItems.id, item.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.price_list_item.update',
      entityType: 'supplier_price_list_item',
      entityId: item.id,
      oldValues: { unitPrice: item.unitPrice, minQuantity: item.minQuantity },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

wholesaleSupplierRoutes.delete(
  '/price-list-items/:id',
  requirePermission('wholesale:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { item } = await getPriceListItem(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db.delete(supplierPriceListItems).where(eq(supplierPriceListItems.id, item.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'wholesale.price_list_item.delete',
      entityType: 'supplier_price_list_item',
      entityId: item.id,
      oldValues: { unitPrice: item.unitPrice },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: item.id, deleted: true });
  },
);
