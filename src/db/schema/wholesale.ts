import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgSchema,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { productSkus, products } from './catalog';
import { merchants, users } from './core';
import { suppliers } from './supply-chain';

/**
 * MKT-10 Supplier & Wholesale Management.
 *
 * Memperluas master supplier SCM-01 dengan kontak, dokumen legalitas,
 * katalog produk supplier, price list bertingkat, serta pengelolaan grosir
 * (tier, pelanggan grosir, pesanan grosir, dan item pesanan).
 */
export const wholesale = pgSchema('wholesale');

const createdAt = timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp('updated_at', { withTimezone: true })
  .defaultNow()
  .notNull()
  .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const supplierContactRoleEnum = wholesale.enum('supplier_contact_role', [
  'primary',
  'sales',
  'finance',
  'operations',
  'support',
  'other',
]);
export const supplierDocumentTypeEnum = wholesale.enum('supplier_document_type', [
  'legality',
  'tax',
  'certification',
  'insurance',
  'contract',
  'other',
]);
export const supplierDocumentStatusEnum = wholesale.enum('supplier_document_status', [
  'valid',
  'expiring',
  'expired',
  'revoked',
]);
export const supplierProductStatusEnum = wholesale.enum('supplier_product_status', [
  'active',
  'inactive',
  'discontinued',
]);
export const priceListStatusEnum = wholesale.enum('price_list_status', [
  'draft',
  'active',
  'expired',
  'inactive',
]);
export const wholesaleTierStatusEnum = wholesale.enum('wholesale_tier_status', [
  'active',
  'inactive',
]);
export const wholesaleCustomerStatusEnum = wholesale.enum('wholesale_customer_status', [
  'active',
  'inactive',
  'suspended',
]);
export const wholesaleOrderStatusEnum = wholesale.enum('wholesale_order_status', [
  'draft',
  'submitted',
  'confirmed',
  'processing',
  'shipped',
  'completed',
  'cancelled',
]);
export const wholesalePaymentStatusEnum = wholesale.enum('wholesale_payment_status', [
  'unpaid',
  'partial',
  'paid',
  'refunded',
]);

/* ------------------------------------------------------------------ */
/* Kontak supplier                                                     */
/* ------------------------------------------------------------------ */

export const supplierContacts = wholesale.table(
  'supplier_contacts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    supplierId: uuid('supplier_id')
      .notNull()
      .references(() => suppliers.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    role: supplierContactRoleEnum('role').default('other').notNull(),
    position: varchar('position', { length: 120 }),
    email: varchar('email', { length: 255 }),
    phone: varchar('phone', { length: 32 }),
    isPrimary: boolean('is_primary').default(false).notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('supplier_contacts_supplier_idx').on(t.supplierId),
    index('supplier_contacts_merchant_idx').on(t.merchantId),
    index('supplier_contacts_email_idx').on(t.email),
  ],
);

/* ------------------------------------------------------------------ */
/* Dokumen supplier                                                    */
/* ------------------------------------------------------------------ */

export const supplierDocuments = wholesale.table(
  'supplier_documents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    supplierId: uuid('supplier_id')
      .notNull()
      .references(() => suppliers.id, { onDelete: 'cascade' }),
    documentType: supplierDocumentTypeEnum('document_type').default('legality').notNull(),
    documentNumber: varchar('document_number', { length: 128 }),
    title: varchar('title', { length: 255 }).notNull(),
    issuedAt: date('issued_at'),
    expiresAt: date('expires_at'),
    fileUrl: varchar('file_url', { length: 512 }),
    status: supplierDocumentStatusEnum('status').default('valid').notNull(),
    notes: text('notes'),
    uploadedBy: uuid('uploaded_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('supplier_documents_supplier_idx').on(t.supplierId),
    index('supplier_documents_type_idx').on(t.documentType),
    index('supplier_documents_status_idx').on(t.status),
    index('supplier_documents_expiry_idx').on(t.expiresAt),
  ],
);

/* ------------------------------------------------------------------ */
/* Katalog produk supplier                                             */
/* ------------------------------------------------------------------ */

export const supplierProducts = wholesale.table(
  'supplier_products',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    supplierId: uuid('supplier_id')
      .notNull()
      .references(() => suppliers.id, { onDelete: 'cascade' }),
    productId: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),
    skuId: uuid('sku_id').references(() => productSkus.id, { onDelete: 'set null' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    category: varchar('category', { length: 120 }),
    unit: varchar('unit', { length: 32 }).default('pcs').notNull(),
    basePrice: numeric('base_price', { precision: 16, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    minOrderQuantity: numeric('min_order_quantity', { precision: 16, scale: 3 })
      .default('1')
      .notNull(),
    leadTimeDays: integer('lead_time_days'),
    status: supplierProductStatusEnum('status').default('active').notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('supplier_products_supplier_code_uq').on(t.supplierId, t.code),
    index('supplier_products_merchant_idx').on(t.merchantId),
    index('supplier_products_product_idx').on(t.productId),
    index('supplier_products_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Price list supplier                                                 */
/* ------------------------------------------------------------------ */

export const supplierPriceLists = wholesale.table(
  'supplier_price_lists',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    supplierId: uuid('supplier_id')
      .notNull()
      .references(() => suppliers.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    validFrom: date('valid_from'),
    validTo: date('valid_to'),
    status: priceListStatusEnum('status').default('draft').notNull(),
    notes: text('notes'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('supplier_price_lists_supplier_code_uq').on(t.supplierId, t.code),
    index('supplier_price_lists_merchant_idx').on(t.merchantId),
    index('supplier_price_lists_status_idx').on(t.status),
  ],
);

export const supplierPriceListItems = wholesale.table(
  'supplier_price_list_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    priceListId: uuid('price_list_id')
      .notNull()
      .references(() => supplierPriceLists.id, { onDelete: 'cascade' }),
    supplierProductId: uuid('supplier_product_id')
      .notNull()
      .references(() => supplierProducts.id, { onDelete: 'cascade' }),
    minQuantity: numeric('min_quantity', { precision: 16, scale: 3 })
      .default('1')
      .notNull(),
    unitPrice: numeric('unit_price', { precision: 16, scale: 2 }).notNull(),
    discountPercent: numeric('discount_percent', { precision: 5, scale: 2 })
      .default('0')
      .notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('supplier_price_list_items_uq').on(t.priceListId, t.supplierProductId, t.minQuantity),
    index('supplier_price_list_items_product_idx').on(t.supplierProductId),
  ],
);

/* ------------------------------------------------------------------ */
/* Tier & pelanggan grosir                                             */
/* ------------------------------------------------------------------ */

export const wholesaleTiers = wholesale.table(
  'wholesale_tiers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    minOrderValue: numeric('min_order_value', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    discountPercent: numeric('discount_percent', { precision: 5, scale: 2 })
      .default('0')
      .notNull(),
    status: wholesaleTierStatusEnum('status').default('active').notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('wholesale_tiers_merchant_code_uq').on(t.merchantId, t.code),
    index('wholesale_tiers_status_idx').on(t.status),
  ],
);

export const wholesaleCustomers = wholesale.table(
  'wholesale_customers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    tierId: uuid('tier_id').references(() => wholesaleTiers.id, { onDelete: 'set null' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    businessName: varchar('business_name', { length: 255 }),
    contactName: varchar('contact_name', { length: 255 }),
    phone: varchar('phone', { length: 32 }),
    email: varchar('email', { length: 255 }),
    address: text('address'),
    city: varchar('city', { length: 120 }),
    province: varchar('province', { length: 120 }),
    postalCode: varchar('postal_code', { length: 20 }),
    creditLimit: numeric('credit_limit', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    paymentTermDays: integer('payment_term_days').default(0).notNull(),
    status: wholesaleCustomerStatusEnum('status').default('active').notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('wholesale_customers_merchant_code_uq').on(t.merchantId, t.code),
    index('wholesale_customers_tier_idx').on(t.tierId),
    index('wholesale_customers_status_idx').on(t.status),
    index('wholesale_customers_email_idx').on(t.email),
  ],
);

/* ------------------------------------------------------------------ */
/* Pesanan grosir                                                      */
/* ------------------------------------------------------------------ */

export const wholesaleOrders = wholesale.table(
  'wholesale_orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => wholesaleCustomers.id, { onDelete: 'restrict' }),
    orderNumber: varchar('order_number', { length: 32 }).notNull(),
    status: wholesaleOrderStatusEnum('status').default('draft').notNull(),
    paymentStatus: wholesalePaymentStatusEnum('payment_status').default('unpaid').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    subtotal: numeric('subtotal', { precision: 16, scale: 2 }).default('0').notNull(),
    discountTotal: numeric('discount_total', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    taxTotal: numeric('tax_total', { precision: 16, scale: 2 }).default('0').notNull(),
    shippingTotal: numeric('shipping_total', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    grandTotal: numeric('grand_total', { precision: 16, scale: 2 }).default('0').notNull(),
    orderedAt: timestamp('ordered_at', { withTimezone: true }).defaultNow().notNull(),
    expectedAt: timestamp('expected_at', { withTimezone: true }),
    confirmedAt: timestamp('confirmed_at', { withTimezone: true }),
    shippedAt: timestamp('shipped_at', { withTimezone: true }),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    cancelledAt: timestamp('cancelled_at', { withTimezone: true }),
    notes: text('notes'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('wholesale_orders_number_uq').on(t.orderNumber),
    index('wholesale_orders_merchant_idx').on(t.merchantId),
    index('wholesale_orders_customer_idx').on(t.customerId),
    index('wholesale_orders_status_idx').on(t.status),
    index('wholesale_orders_payment_idx').on(t.paymentStatus),
  ],
);

export const wholesaleOrderItems = wholesale.table(
  'wholesale_order_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderId: uuid('order_id')
      .notNull()
      .references(() => wholesaleOrders.id, { onDelete: 'cascade' }),
    supplierProductId: uuid('supplier_product_id').references(() => supplierProducts.id, {
      onDelete: 'set null',
    }),
    productId: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),
    skuId: uuid('sku_id').references(() => productSkus.id, { onDelete: 'set null' }),
    description: varchar('description', { length: 500 }).notNull(),
    quantity: numeric('quantity', { precision: 16, scale: 3 }).notNull(),
    unitPrice: numeric('unit_price', { precision: 16, scale: 2 }).notNull(),
    discountPercent: numeric('discount_percent', { precision: 5, scale: 2 })
      .default('0')
      .notNull(),
    lineTotal: numeric('line_total', { precision: 16, scale: 2 }).notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('wholesale_order_items_order_idx').on(t.orderId),
    index('wholesale_order_items_product_idx').on(t.supplierProductId),
  ],
);
