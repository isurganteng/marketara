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
import { markets, merchants, users } from './core';

/**
 * SYS-09 Community & Business Engagement dan SYS-10 Government Integration.
 *
 * Grup komunitas, anggota, postingan, komentar, acara, pendaftaran acara,
 * instansi pemerintah, program bantuan, pengajuan program, laporan regulasi,
 * dan perizinan usaha.
 */
export const engagement = pgSchema('engagement');

const createdAt = timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp('updated_at', { withTimezone: true })
  .defaultNow()
  .notNull()
  .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const communityGroupTypeEnum = engagement.enum('community_group_type', [
  'community',
  'association',
  'cooperative',
  'forum',
  'program',
]);
export const communityGroupStatusEnum = engagement.enum('community_group_status', [
  'active',
  'inactive',
  'archived',
]);
export const communityMemberRoleEnum = engagement.enum('community_member_role', [
  'member',
  'moderator',
  'admin',
]);
export const communityMemberStatusEnum = engagement.enum('community_member_status', [
  'active',
  'inactive',
  'pending',
]);
export const communityPostTypeEnum = engagement.enum('community_post_type', [
  'announcement',
  'discussion',
  'question',
  'event',
]);
export const communityPostStatusEnum = engagement.enum('community_post_status', [
  'draft',
  'published',
  'hidden',
]);
export const communityCommentStatusEnum = engagement.enum('community_comment_status', [
  'visible',
  'hidden',
]);
export const communityEventTypeEnum = engagement.enum('community_event_type', [
  'workshop',
  'training',
  'bazaar',
  'meeting',
  'webinar',
  'other',
]);
export const communityEventStatusEnum = engagement.enum('community_event_status', [
  'draft',
  'published',
  'ongoing',
  'completed',
  'cancelled',
]);
export const eventRegistrationStatusEnum = engagement.enum('event_registration_status', [
  'registered',
  'confirmed',
  'attended',
  'cancelled',
  'no_show',
]);
export const governmentAgencyLevelEnum = engagement.enum('government_agency_level', [
  'national',
  'provincial',
  'city',
  'district',
]);
export const governmentProgramTypeEnum = engagement.enum('government_program_type', [
  'subsidy',
  'training',
  'grant',
  'licensing',
  'certification',
  'other',
]);
export const governmentProgramStatusEnum = engagement.enum('government_program_status', [
  'draft',
  'open',
  'closed',
  'archived',
]);
export const programApplicationStatusEnum = engagement.enum('program_application_status', [
  'draft',
  'submitted',
  'under_review',
  'approved',
  'rejected',
  'disbursed',
]);
export const regulatoryReportTypeEnum = engagement.enum('regulatory_report_type', [
  'tax',
  'permit',
  'occupancy',
  'food_safety',
  'environment',
  'other',
]);
export const regulatoryReportStatusEnum = engagement.enum('regulatory_report_status', [
  'draft',
  'submitted',
  'accepted',
  'rejected',
]);
export const businessLicenseStatusEnum = engagement.enum('business_license_status', [
  'active',
  'expiring',
  'expired',
  'revoked',
]);

/* ------------------------------------------------------------------ */
/* Komunitas                                                           */
/* ------------------------------------------------------------------ */

export const communityGroups = engagement.table(
  'community_groups',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    type: communityGroupTypeEnum('type').default('community').notNull(),
    status: communityGroupStatusEnum('status').default('active').notNull(),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'set null' }),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'set null' }),
    memberCount: integer('member_count').default(0).notNull(),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('community_groups_code_uq').on(t.code),
    index('community_groups_status_idx').on(t.status),
    index('community_groups_market_idx').on(t.marketId),
    index('community_groups_merchant_idx').on(t.merchantId),
  ],
);

export const communityMembers = engagement.table(
  'community_members',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    groupId: uuid('group_id')
      .notNull()
      .references(() => communityGroups.id, { onDelete: 'cascade' }),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    role: communityMemberRoleEnum('role').default('member').notNull(),
    status: communityMemberStatusEnum('status').default('active').notNull(),
    joinedAt: timestamp('joined_at', { withTimezone: true }).defaultNow().notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('community_members_group_idx').on(t.groupId),
    index('community_members_user_idx').on(t.userId),
    index('community_members_merchant_idx').on(t.merchantId),
    index('community_members_status_idx').on(t.status),
  ],
);

export const communityPosts = engagement.table(
  'community_posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    groupId: uuid('group_id')
      .notNull()
      .references(() => communityGroups.id, { onDelete: 'cascade' }),
    authorUserId: uuid('author_user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    type: communityPostTypeEnum('type').default('discussion').notNull(),
    status: communityPostStatusEnum('status').default('published').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    content: text('content'),
    isPinned: boolean('is_pinned').default(false).notNull(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('community_posts_group_idx').on(t.groupId),
    index('community_posts_status_idx').on(t.status),
    index('community_posts_type_idx').on(t.type),
    index('community_posts_published_idx').on(t.publishedAt),
  ],
);

export const communityComments = engagement.table(
  'community_comments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    postId: uuid('post_id')
      .notNull()
      .references(() => communityPosts.id, { onDelete: 'cascade' }),
    authorUserId: uuid('author_user_id').references(() => users.id, {
      onDelete: 'set null',
    }),
    parentId: uuid('parent_id'),
    content: text('content').notNull(),
    status: communityCommentStatusEnum('status').default('visible').notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('community_comments_post_idx').on(t.postId),
    index('community_comments_parent_idx').on(t.parentId),
    index('community_comments_status_idx').on(t.status),
  ],
);

export const communityEvents = engagement.table(
  'community_events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    groupId: uuid('group_id').references(() => communityGroups.id, { onDelete: 'set null' }),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'set null' }),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    eventType: communityEventTypeEnum('event_type').default('workshop').notNull(),
    status: communityEventStatusEnum('status').default('draft').notNull(),
    startsAt: timestamp('starts_at', { withTimezone: true }).notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }),
    location: varchar('location', { length: 255 }),
    isOnline: boolean('is_online').default(false).notNull(),
    capacity: integer('capacity'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('community_events_group_idx').on(t.groupId),
    index('community_events_status_idx').on(t.status),
    index('community_events_start_idx').on(t.startsAt),
  ],
);

export const eventRegistrations = engagement.table(
  'event_registrations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    eventId: uuid('event_id')
      .notNull()
      .references(() => communityEvents.id, { onDelete: 'cascade' }),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    status: eventRegistrationStatusEnum('status').default('registered').notNull(),
    registeredAt: timestamp('registered_at', { withTimezone: true }).defaultNow().notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('event_registrations_event_user_uq').on(t.eventId, t.userId),
    index('event_registrations_event_idx').on(t.eventId),
    index('event_registrations_merchant_idx').on(t.merchantId),
    index('event_registrations_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Pemerintah                                                          */
/* ------------------------------------------------------------------ */

export const governmentAgencies = engagement.table(
  'government_agencies',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    level: governmentAgencyLevelEnum('level').default('city').notNull(),
    sector: varchar('sector', { length: 120 }),
    description: text('description'),
    contactEmail: varchar('contact_email', { length: 255 }),
    contactPhone: varchar('contact_phone', { length: 32 }),
    website: varchar('website', { length: 512 }),
    address: text('address'),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('government_agencies_code_uq').on(t.code),
    index('government_agencies_level_idx').on(t.level),
    index('government_agencies_sector_idx').on(t.sector),
  ],
);

export const governmentPrograms = engagement.table(
  'government_programs',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    agencyId: uuid('agency_id')
      .notNull()
      .references(() => governmentAgencies.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    programType: governmentProgramTypeEnum('program_type').default('subsidy').notNull(),
    budget: numeric('budget', { precision: 18, scale: 2 }).default('0').notNull(),
    currency: varchar('currency', { length: 3 }).default('IDR').notNull(),
    quota: integer('quota'),
    openAt: date('open_at'),
    closeAt: date('close_at'),
    status: governmentProgramStatusEnum('status').default('draft').notNull(),
    requirements: jsonb('requirements').$type<string[]>().default([]).notNull(),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('government_programs_code_uq').on(t.code),
    index('government_programs_agency_idx').on(t.agencyId),
    index('government_programs_status_idx').on(t.status),
    index('government_programs_type_idx').on(t.programType),
  ],
);

export const programApplications = engagement.table(
  'program_applications',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    programId: uuid('program_id')
      .notNull()
      .references(() => governmentPrograms.id, { onDelete: 'restrict' }),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    applicationNumber: varchar('application_number', { length: 32 }).notNull(),
    status: programApplicationStatusEnum('status').default('draft').notNull(),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    reviewedAt: timestamp('reviewed_at', { withTimezone: true }),
    approvedAmount: numeric('approved_amount', { precision: 18, scale: 2 }),
    reviewerNotes: text('reviewer_notes'),
    documents: jsonb('documents').$type<Record<string, unknown>[]>().default([]).notNull(),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('program_applications_number_uq').on(t.applicationNumber),
    index('program_applications_program_idx').on(t.programId),
    index('program_applications_merchant_idx').on(t.merchantId),
    index('program_applications_status_idx').on(t.status),
  ],
);

export const regulatoryReports = engagement.table(
  'regulatory_reports',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    agencyId: uuid('agency_id').references(() => governmentAgencies.id, {
      onDelete: 'set null',
    }),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'set null' }),
    reportNumber: varchar('report_number', { length: 32 }).notNull(),
    reportType: regulatoryReportTypeEnum('report_type').default('other').notNull(),
    periodStart: date('period_start'),
    periodEnd: date('period_end'),
    status: regulatoryReportStatusEnum('status').default('draft').notNull(),
    submittedAt: timestamp('submitted_at', { withTimezone: true }),
    notes: text('notes'),
    attachments: jsonb('attachments').$type<Record<string, unknown>[]>().default([]).notNull(),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('regulatory_reports_number_uq').on(t.reportNumber),
    index('regulatory_reports_merchant_idx').on(t.merchantId),
    index('regulatory_reports_market_idx').on(t.marketId),
    index('regulatory_reports_type_idx').on(t.reportType),
    index('regulatory_reports_status_idx').on(t.status),
  ],
);

export const businessLicenses = engagement.table(
  'business_licenses',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    agencyId: uuid('agency_id').references(() => governmentAgencies.id, {
      onDelete: 'set null',
    }),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    licenseNumber: varchar('license_number', { length: 128 }).notNull(),
    licenseType: varchar('license_type', { length: 120 }).notNull(),
    issuedAt: date('issued_at'),
    expiresAt: date('expires_at'),
    status: businessLicenseStatusEnum('status').default('active').notNull(),
    documentUrl: varchar('document_url', { length: 512 }),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('business_licenses_number_uq').on(t.licenseNumber),
    index('business_licenses_merchant_idx').on(t.merchantId),
    index('business_licenses_status_idx').on(t.status),
    index('business_licenses_expiry_idx').on(t.expiresAt),
  ],
);
