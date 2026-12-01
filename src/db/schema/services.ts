import {
  boolean,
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
import { merchants, users } from './core';

/**
 * MKT-11 Business Services Marketplace.
 *
 * Kategori jasa, penyedia jasa, listing jasa, paket layanan, permintaan jasa,
 * penawaran, kontrak kerja, dan ulasan penyedia.
 */
export const services = pgSchema('services');

const createdAt = timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp('updated_at', { withTimezone: true })
  .defaultNow()
  .notNull()
  .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const serviceProviderTypeEnum = services.enum('provider_type', [
  'individual',
  'business',
  'agency',
  'freelancer',
  'cooperative',
]);
export const serviceProviderStatusEnum = services.enum('provider_status', [
  'pending_verification',
  'active',
  'inactive',
  'suspended',
]);
export const serviceListingStatusEnum = services.enum('listing_status', [
  'draft',
  'published',
  'paused',
  'archived',
]);
export const servicePricingTypeEnum = services.enum('pricing_type', [
  'fixed',
  'hourly',
  'daily',
  'package',
  'custom',
]);
export const serviceRequestStatusEnum = services.enum('request_status', [
  'draft',
  'submitted',
  'quoted',
  'accepted',
  'in_progress',
  'completed',
  'cancelled',
  'disputed',
]);
export const serviceQuoteStatusEnum = services.enum('quote_status', [
  'pending',
  'submitted',
  'accepted',
  'rejected',
  'expired',
  'withdrawn',
]);
export const serviceContractStatusEnum = services.enum('contract_status', [
  'draft',
  'active',
  'completed',
  'terminated',
]);
export const serviceReviewStatusEnum = services.enum('review_status', [
  'pending',
  'published',
  'hidden',
]);

/* ------------------------------------------------------------------ */
/* Kategori jasa                                                       */
/* ------------------------------------------------------------------ */

export const serviceCategories = services.table(
  'service_categories',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 128 }).notNull(),
    description: text('description'),
    icon: varchar('icon', { length: 64 }),
    sortOrder: integer('sort_order').default(0).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('service_categories_code_uq').on(t.code),
    index('service_categories_active_idx').on(t.isActive),
  ],
);

/* ------------------------------------------------------------------ */
/* Penyedia jasa                                                       */
/* ------------------------------------------------------------------ */

export const serviceProviders = services.table(
  'service_providers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    type: serviceProviderTypeEnum('type').default('business').notNull(),
    description: text('description'),
    contactName: varchar('contact_name', { length: 255 }),
    contactEmail: varchar('contact_email', { length: 255 }),
    contactPhone: varchar('contact_phone', { length: 32 }),
    website: varchar('website', { length: 512 }),
    city: varchar('city', { length: 120 }),
    province: varchar('province', { length: 120 }),
    rating: numeric('rating', { precision: 3, scale: 2 }).default('0').notNull(),
    completedOrders: integer('completed_orders').default(0).notNull(),
    status: serviceProviderStatusEnum('status').default('pending_verification').notNull(),
    verifiedAt: timestamp('verified_at', { withTimezone: true }),
    notes: text('notes'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('service_providers_merchant_code_uq').on(t.merchantId, t.code),
    index('service_providers_status_idx').on(t.status),
    index('service_providers_type_idx').on(t.type),
  ],
);

/* ------------------------------------------------------------------ */
/* Listing jasa                                                        */
/* ------------------------------------------------------------------ */

export const serviceListings = services.table(
  'service_listings',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    providerId: uuid('provider_id')
      .notNull()
      .references(() => serviceProviders.id, { onDelete: 'cascade' }),
    categoryId: uuid('category_id').references(() => serviceCategories.id, {
      onDelete: 'set null',
    }),
    code: varchar('code', { length: 64 }).notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    pricingType: servicePricingTypeEnum('pricing_type').default('fixed').notNull(),
    basePrice: numeric('base_price', { precision: 16, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    durationDays: integer('duration_days'),
    status: serviceListingStatusEnum('status').default('draft').notNull(),
    isFeatured: boolean('is_featured').default(false).notNull(),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('service_listings_merchant_code_uq').on(t.merchantId, t.code),
    index('service_listings_provider_idx').on(t.providerId),
    index('service_listings_category_idx').on(t.categoryId),
    index('service_listings_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Paket layanan                                                       */
/* ------------------------------------------------------------------ */

export const servicePackages = services.table(
  'service_packages',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    listingId: uuid('listing_id')
      .notNull()
      .references(() => serviceListings.id, { onDelete: 'cascade' }),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    price: numeric('price', { precision: 16, scale: 2 }).default('0').notNull(),
    durationDays: integer('duration_days'),
    deliverables: jsonb('deliverables').$type<string[]>().default([]).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('service_packages_listing_idx').on(t.listingId),
    index('service_packages_active_idx').on(t.isActive),
  ],
);

/* ------------------------------------------------------------------ */
/* Permintaan jasa                                                     */
/* ------------------------------------------------------------------ */

export const serviceRequests = services.table(
  'service_requests',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    providerId: uuid('provider_id')
      .notNull()
      .references(() => serviceProviders.id, { onDelete: 'restrict' }),
    listingId: uuid('listing_id').references(() => serviceListings.id, {
      onDelete: 'set null',
    }),
    packageId: uuid('package_id').references(() => servicePackages.id, {
      onDelete: 'set null',
    }),
    requestNumber: varchar('request_number', { length: 32 }).notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    budgetMin: numeric('budget_min', { precision: 16, scale: 2 }),
    budgetMax: numeric('budget_max', { precision: 16, scale: 2 }),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    expectedStartDate: date('expected_start_date'),
    status: serviceRequestStatusEnum('status').default('draft').notNull(),
    requestedBy: uuid('requested_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('service_requests_number_uq').on(t.requestNumber),
    index('service_requests_merchant_idx').on(t.merchantId),
    index('service_requests_provider_idx').on(t.providerId),
    index('service_requests_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Penawaran                                                           */
/* ------------------------------------------------------------------ */

export const serviceQuotes = services.table(
  'service_quotes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    requestId: uuid('request_id')
      .notNull()
      .references(() => serviceRequests.id, { onDelete: 'cascade' }),
    providerId: uuid('provider_id')
      .notNull()
      .references(() => serviceProviders.id, { onDelete: 'restrict' }),
    quoteNumber: varchar('quote_number', { length: 32 }).notNull(),
    amount: numeric('amount', { precision: 16, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    durationDays: integer('duration_days'),
    validUntil: date('valid_until'),
    status: serviceQuoteStatusEnum('status').default('submitted').notNull(),
    proposal: text('proposal'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('service_quotes_number_uq').on(t.quoteNumber),
    index('service_quotes_request_idx').on(t.requestId),
    index('service_quotes_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Kontrak kerja                                                       */
/* ------------------------------------------------------------------ */

export const serviceContracts = services.table(
  'service_contracts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    providerId: uuid('provider_id')
      .notNull()
      .references(() => serviceProviders.id, { onDelete: 'restrict' }),
    requestId: uuid('request_id').references(() => serviceRequests.id, {
      onDelete: 'set null',
    }),
    quoteId: uuid('quote_id').references(() => serviceQuotes.id, { onDelete: 'set null' }),
    contractNumber: varchar('contract_number', { length: 32 }).notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    amount: numeric('amount', { precision: 16, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    startDate: date('start_date'),
    endDate: date('end_date'),
    status: serviceContractStatusEnum('status').default('draft').notNull(),
    terms: text('terms'),
    signedAt: timestamp('signed_at', { withTimezone: true }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('service_contracts_number_uq').on(t.contractNumber),
    index('service_contracts_merchant_idx').on(t.merchantId),
    index('service_contracts_provider_idx').on(t.providerId),
    index('service_contracts_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Ulasan                                                              */
/* ------------------------------------------------------------------ */

export const serviceReviews = services.table(
  'service_reviews',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    providerId: uuid('provider_id')
      .notNull()
      .references(() => serviceProviders.id, { onDelete: 'cascade' }),
    listingId: uuid('listing_id').references(() => serviceListings.id, {
      onDelete: 'set null',
    }),
    requestId: uuid('request_id').references(() => serviceRequests.id, {
      onDelete: 'set null',
    }),
    rating: integer('rating').notNull(),
    title: varchar('title', { length: 255 }),
    comment: text('comment'),
    status: serviceReviewStatusEnum('status').default('pending').notNull(),
    reviewedBy: uuid('reviewed_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('service_reviews_provider_idx').on(t.providerId),
    index('service_reviews_merchant_idx').on(t.merchantId),
    index('service_reviews_rating_idx').on(t.rating),
    index('service_reviews_status_idx').on(t.status),
  ],
);
