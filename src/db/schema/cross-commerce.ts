import {
  date,
  index,
  integer,
  jsonb,
  numeric,
  pgSchema,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';
import { productSkus, products } from './catalog';
import { orders } from './commerce';
import { merchants, users } from './core';

/**
 * MKT-16 Cross-Merchant Commerce & Affiliate Ecosystem.
 *
 * Bundel lintas merchant, item bundel, pesanan bundel, program afiliasi,
 * afiliasi, pendaftaran, tautan afiliasi, konversi komisi, dan pembayaran
 * komisi.
 */
export const crossCommerce = pgSchema('cross_commerce');

const createdAt = timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp('updated_at', { withTimezone: true })
  .defaultNow()
  .notNull()
  .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const bundleStatusEnum = crossCommerce.enum('bundle_status', [
  'draft',
  'active',
  'paused',
  'archived',
]);
export const bundleOrderStatusEnum = crossCommerce.enum('bundle_order_status', [
  'pending',
  'confirmed',
  'processing',
  'completed',
  'cancelled',
]);
export const affiliateProgramStatusEnum = crossCommerce.enum('affiliate_program_status', [
  'draft',
  'active',
  'paused',
  'ended',
]);
export const affiliateTypeEnum = crossCommerce.enum('affiliate_type', [
  'individual',
  'business',
  'creator',
  'partner',
]);
export const affiliateStatusEnum = crossCommerce.enum('affiliate_status', [
  'pending',
  'active',
  'suspended',
  'rejected',
]);
export const enrollmentStatusEnum = crossCommerce.enum('enrollment_status', [
  'pending',
  'approved',
  'rejected',
  'inactive',
]);
export const affiliateLinkStatusEnum = crossCommerce.enum('affiliate_link_status', [
  'active',
  'inactive',
]);
export const affiliateTargetTypeEnum = crossCommerce.enum('affiliate_target_type', [
  'product',
  'storefront',
  'bundle',
  'merchant',
]);
export const commissionTypeEnum = crossCommerce.enum('commission_type', [
  'percentage',
  'fixed',
  'tiered',
]);
export const conversionStatusEnum = crossCommerce.enum('conversion_status', [
  'pending',
  'approved',
  'rejected',
  'paid',
]);
export const payoutStatusEnum = crossCommerce.enum('payout_status', [
  'requested',
  'processing',
  'paid',
  'rejected',
]);

/* ------------------------------------------------------------------ */
/* Bundel lintas merchant                                              */
/* ------------------------------------------------------------------ */

export const crossMerchantBundles = crossCommerce.table(
  'cross_merchant_bundles',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    curatorMerchantId: uuid('curator_merchant_id').references(() => merchants.id, {
      onDelete: 'set null',
    }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    price: numeric('price', { precision: 16, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    imageUrl: varchar('image_url', { length: 512 }),
    status: bundleStatusEnum('status').default('draft').notNull(),
    startsAt: timestamp('starts_at', { withTimezone: true }),
    endsAt: timestamp('ends_at', { withTimezone: true }),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('cross_merchant_bundles_code_uq').on(t.code),
    index('cross_merchant_bundles_curator_idx').on(t.curatorMerchantId),
    index('cross_merchant_bundles_status_idx').on(t.status),
  ],
);

export const crossMerchantBundleItems = crossCommerce.table(
  'cross_merchant_bundle_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    bundleId: uuid('bundle_id')
      .notNull()
      .references(() => crossMerchantBundles.id, { onDelete: 'cascade' }),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    productId: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),
    skuId: uuid('sku_id').references(() => productSkus.id, { onDelete: 'set null' }),
    name: varchar('name', { length: 255 }).notNull(),
    quantity: numeric('quantity', { precision: 16, scale: 3 }).default('1').notNull(),
    unitPrice: numeric('unit_price', { precision: 16, scale: 2 }).default('0').notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('cross_bundle_items_bundle_idx').on(t.bundleId),
    index('cross_bundle_items_merchant_idx').on(t.merchantId),
  ],
);

export const crossMerchantBundleOrders = crossCommerce.table(
  'cross_merchant_bundle_orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    bundleId: uuid('bundle_id')
      .notNull()
      .references(() => crossMerchantBundles.id, { onDelete: 'restrict' }),
    curatorMerchantId: uuid('curator_merchant_id').references(() => merchants.id, {
      onDelete: 'set null',
    }),
    orderNumber: varchar('order_number', { length: 32 }).notNull(),
    customerName: varchar('customer_name', { length: 255 }).notNull(),
    customerEmail: varchar('customer_email', { length: 255 }),
    customerPhone: varchar('customer_phone', { length: 32 }),
    quantity: integer('quantity').default(1).notNull(),
    unitPrice: numeric('unit_price', { precision: 16, scale: 2 }).default('0').notNull(),
    total: numeric('total', { precision: 16, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    status: bundleOrderStatusEnum('status').default('pending').notNull(),
    shippingAddress: text('shipping_address'),
    notes: text('notes'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('cross_bundle_orders_number_uq').on(t.orderNumber),
    index('cross_bundle_orders_bundle_idx').on(t.bundleId),
    index('cross_bundle_orders_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Program afiliasi                                                    */
/* ------------------------------------------------------------------ */

export const affiliatePrograms = crossCommerce.table(
  'affiliate_programs',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    commissionType: commissionTypeEnum('commission_type').default('percentage').notNull(),
    commissionRate: numeric('commission_rate', { precision: 5, scale: 2 })
      .default('0')
      .notNull(),
    fixedCommission: numeric('fixed_commission', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    cookieDays: integer('cookie_days').default(30).notNull(),
    minPayout: numeric('min_payout', { precision: 16, scale: 2 }).default('0').notNull(),
    status: affiliateProgramStatusEnum('status').default('draft').notNull(),
    startsAt: date('starts_at'),
    endsAt: date('ends_at'),
    terms: text('terms'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('affiliate_programs_merchant_code_uq').on(t.merchantId, t.code),
    index('affiliate_programs_status_idx').on(t.status),
  ],
);

export const affiliates = crossCommerce.table(
  'affiliates',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }),
    phone: varchar('phone', { length: 32 }),
    type: affiliateTypeEnum('type').default('individual').notNull(),
    status: affiliateStatusEnum('status').default('pending').notNull(),
    payoutMethod: varchar('payout_method', { length: 64 }),
    payoutDetails: jsonb('payout_details').$type<Record<string, unknown>>(),
    notes: text('notes'),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('affiliates_code_uq').on(t.code),
    index('affiliates_email_idx').on(t.email),
    index('affiliates_status_idx').on(t.status),
    index('affiliates_user_idx').on(t.userId),
  ],
);

export const affiliateEnrollments = crossCommerce.table(
  'affiliate_enrollments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    programId: uuid('program_id')
      .notNull()
      .references(() => affiliatePrograms.id, { onDelete: 'cascade' }),
    affiliateId: uuid('affiliate_id')
      .notNull()
      .references(() => affiliates.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    status: enrollmentStatusEnum('status').default('pending').notNull(),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('affiliate_enrollments_program_affiliate_uq').on(t.programId, t.affiliateId),
    uniqueIndex('affiliate_enrollments_code_uq').on(t.code),
    index('affiliate_enrollments_merchant_idx').on(t.merchantId),
    index('affiliate_enrollments_status_idx').on(t.status),
  ],
);

export const affiliateLinks = crossCommerce.table(
  'affiliate_links',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    enrollmentId: uuid('enrollment_id')
      .notNull()
      .references(() => affiliateEnrollments.id, { onDelete: 'cascade' }),
    programId: uuid('program_id')
      .notNull()
      .references(() => affiliatePrograms.id, { onDelete: 'cascade' }),
    affiliateId: uuid('affiliate_id')
      .notNull()
      .references(() => affiliates.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    targetType: affiliateTargetTypeEnum('target_type').default('product').notNull(),
    targetId: uuid('target_id'),
    url: varchar('url', { length: 1024 }),
    clickCount: integer('click_count').default(0).notNull(),
    conversionCount: integer('conversion_count').default(0).notNull(),
    status: affiliateLinkStatusEnum('status').default('active').notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('affiliate_links_code_uq').on(t.code),
    index('affiliate_links_merchant_idx').on(t.merchantId),
    index('affiliate_links_affiliate_idx').on(t.affiliateId),
    index('affiliate_links_program_idx').on(t.programId),
  ],
);

export const affiliateConversions = crossCommerce.table(
  'affiliate_conversions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    linkId: uuid('link_id')
      .notNull()
      .references(() => affiliateLinks.id, { onDelete: 'cascade' }),
    programId: uuid('program_id')
      .notNull()
      .references(() => affiliatePrograms.id, { onDelete: 'cascade' }),
    affiliateId: uuid('affiliate_id')
      .notNull()
      .references(() => affiliates.id, { onDelete: 'cascade' }),
    orderId: uuid('order_id').references(() => orders.id, { onDelete: 'set null' }),
    orderAmount: numeric('order_amount', { precision: 16, scale: 2 }).default('0').notNull(),
    commissionAmount: numeric('commission_amount', { precision: 16, scale: 2 })
      .default('0')
      .notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    status: conversionStatusEnum('status').default('pending').notNull(),
    approvedAt: timestamp('approved_at', { withTimezone: true }),
    paidAt: timestamp('paid_at', { withTimezone: true }),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('affiliate_conversions_merchant_idx').on(t.merchantId),
    index('affiliate_conversions_affiliate_idx').on(t.affiliateId),
    index('affiliate_conversions_link_idx').on(t.linkId),
    index('affiliate_conversions_status_idx').on(t.status),
  ],
);

export const affiliatePayouts = crossCommerce.table(
  'affiliate_payouts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    affiliateId: uuid('affiliate_id')
      .notNull()
      .references(() => affiliates.id, { onDelete: 'cascade' }),
    payoutNumber: varchar('payout_number', { length: 32 }).notNull(),
    amount: numeric('amount', { precision: 16, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    method: varchar('method', { length: 64 }),
    status: payoutStatusEnum('status').default('requested').notNull(),
    requestedAt: timestamp('requested_at', { withTimezone: true }).defaultNow().notNull(),
    processedAt: timestamp('processed_at', { withTimezone: true }),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('affiliate_payouts_number_uq').on(t.payoutNumber),
    index('affiliate_payouts_merchant_idx').on(t.merchantId),
    index('affiliate_payouts_affiliate_idx').on(t.affiliateId),
    index('affiliate_payouts_status_idx').on(t.status),
  ],
);
