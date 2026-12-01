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
 * MKT-14 Market Management Dashboard & MKT-15 Data Intelligence.
 *
 * Definisi metrik, snapshot metrik pasar, dashboard dan widget, insight,
 * laporan, benchmark, serta prediksi metrik.
 */
export const intelligence = pgSchema('intelligence');

const createdAt = timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp('updated_at', { withTimezone: true })
  .defaultNow()
  .notNull()
  .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const metricCategoryEnum = intelligence.enum('metric_category', [
  'occupancy',
  'revenue',
  'traffic',
  'tenant',
  'operations',
  'finance',
  'customer',
  'other',
]);
export const metricAggregationEnum = intelligence.enum('metric_aggregation', [
  'sum',
  'avg',
  'min',
  'max',
  'count',
  'ratio',
]);
export const dashboardStatusEnum = intelligence.enum('dashboard_status', ['active', 'inactive']);
export const widgetTypeEnum = intelligence.enum('widget_type', [
  'metric',
  'line_chart',
  'bar_chart',
  'pie_chart',
  'table',
  'map',
  'list',
]);
export const insightTypeEnum = intelligence.enum('insight_type', [
  'occupancy',
  'revenue',
  'traffic',
  'tenant',
  'trend',
  'anomaly',
  'benchmark',
]);
export const insightSeverityEnum = intelligence.enum('insight_severity', [
  'info',
  'low',
  'medium',
  'high',
  'critical',
]);
export const insightStatusEnum = intelligence.enum('insight_status', [
  'new',
  'reviewed',
  'actioned',
  'dismissed',
]);
export const reportTypeEnum = intelligence.enum('report_type', [
  'daily',
  'weekly',
  'monthly',
  'quarterly',
  'yearly',
  'custom',
]);
export const reportStatusEnum = intelligence.enum('report_status', [
  'draft',
  'generating',
  'ready',
  'failed',
  'archived',
]);
export const predictionStatusEnum = intelligence.enum('prediction_status', [
  'draft',
  'published',
  'archived',
]);

/* ------------------------------------------------------------------ */
/* Definisi metrik                                                     */
/* ------------------------------------------------------------------ */

export const metricDefinitions = intelligence.table(
  'metric_definitions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    key: varchar('key', { length: 64 }).notNull(),
    name: varchar('name', { length: 128 }).notNull(),
    description: text('description'),
    category: metricCategoryEnum('category').default('other').notNull(),
    unit: varchar('unit', { length: 32 }),
    aggregation: metricAggregationEnum('aggregation').default('sum').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('metric_definitions_key_uq').on(t.key),
    index('metric_definitions_category_idx').on(t.category),
  ],
);

/* ------------------------------------------------------------------ */
/* Snapshot metrik                                                     */
/* ------------------------------------------------------------------ */

export const metricSnapshots = intelligence.table(
  'metric_snapshots',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'cascade' }),
    metricId: uuid('metric_id')
      .notNull()
      .references(() => metricDefinitions.id, { onDelete: 'cascade' }),
    periodDate: date('period_date').notNull(),
    value: numeric('value', { precision: 18, scale: 4 }).notNull(),
    dimension: jsonb('dimension').$type<Record<string, unknown>>(),
    source: varchar('source', { length: 64 }).default('manual').notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('metric_snapshots_metric_idx').on(t.metricId),
    index('metric_snapshots_market_idx').on(t.marketId),
    index('metric_snapshots_merchant_idx').on(t.merchantId),
    index('metric_snapshots_period_idx').on(t.periodDate),
  ],
);

/* ------------------------------------------------------------------ */
/* Dashboard                                                           */
/* ------------------------------------------------------------------ */

export const dashboards = intelligence.table(
  'dashboards',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    layout: jsonb('layout').$type<Record<string, unknown>>(),
    status: dashboardStatusEnum('status').default('active').notNull(),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('dashboards_code_uq').on(t.code),
    index('dashboards_merchant_idx').on(t.merchantId),
    index('dashboards_market_idx').on(t.marketId),
    index('dashboards_status_idx').on(t.status),
  ],
);

export const dashboardWidgets = intelligence.table(
  'dashboard_widgets',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    dashboardId: uuid('dashboard_id')
      .notNull()
      .references(() => dashboards.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    type: widgetTypeEnum('type').default('metric').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    metricId: uuid('metric_id').references(() => metricDefinitions.id, {
      onDelete: 'set null',
    }),
    config: jsonb('config').$type<Record<string, unknown>>(),
    sortOrder: integer('sort_order').default(0).notNull(),
    width: integer('width').default(4).notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('dashboard_widgets_dashboard_code_uq').on(t.dashboardId, t.code),
    index('dashboard_widgets_dashboard_idx').on(t.dashboardId),
    index('dashboard_widgets_metric_idx').on(t.metricId),
  ],
);

/* ------------------------------------------------------------------ */
/* Insight pasar                                                       */
/* ------------------------------------------------------------------ */

export const marketInsights = intelligence.table(
  'market_insights',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'cascade' }),
    type: insightTypeEnum('type').default('trend').notNull(),
    severity: insightSeverityEnum('severity').default('info').notNull(),
    status: insightStatusEnum('status').default('new').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    summary: text('summary'),
    recommendation: text('recommendation'),
    periodStart: date('period_start'),
    periodEnd: date('period_end'),
    confidence: numeric('confidence', { precision: 5, scale: 2 }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('market_insights_market_idx').on(t.marketId),
    index('market_insights_merchant_idx').on(t.merchantId),
    index('market_insights_type_idx').on(t.type),
    index('market_insights_status_idx').on(t.status),
    index('market_insights_severity_idx').on(t.severity),
  ],
);

/* ------------------------------------------------------------------ */
/* Laporan pasar                                                       */
/* ------------------------------------------------------------------ */

export const marketReports = intelligence.table(
  'market_reports',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'cascade' }),
    reportNumber: varchar('report_number', { length: 32 }).notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    reportType: reportTypeEnum('report_type').default('monthly').notNull(),
    periodStart: date('period_start'),
    periodEnd: date('period_end'),
    status: reportStatusEnum('status').default('draft').notNull(),
    summary: jsonb('summary').$type<Record<string, unknown>>(),
    fileUrl: varchar('file_url', { length: 512 }),
    generatedAt: timestamp('generated_at', { withTimezone: true }),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('market_reports_number_uq').on(t.reportNumber),
    index('market_reports_market_idx').on(t.marketId),
    index('market_reports_status_idx').on(t.status),
    index('market_reports_type_idx').on(t.reportType),
  ],
);

/* ------------------------------------------------------------------ */
/* Benchmark                                                           */
/* ------------------------------------------------------------------ */

export const marketBenchmarks = intelligence.table(
  'market_benchmarks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'cascade' }),
    metricId: uuid('metric_id')
      .notNull()
      .references(() => metricDefinitions.id, { onDelete: 'cascade' }),
    periodDate: date('period_date').notNull(),
    value: numeric('value', { precision: 18, scale: 4 }).notNull(),
    percentile: numeric('percentile', { precision: 5, scale: 2 }),
    cohort: varchar('cohort', { length: 64 }),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('market_benchmarks_metric_idx').on(t.metricId),
    index('market_benchmarks_market_idx').on(t.marketId),
    index('market_benchmarks_period_idx').on(t.periodDate),
  ],
);

/* ------------------------------------------------------------------ */
/* Prediksi metrik                                                     */
/* ------------------------------------------------------------------ */

export const metricPredictions = intelligence.table(
  'metric_predictions',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id').references(() => merchants.id, { onDelete: 'cascade' }),
    marketId: uuid('market_id').references(() => markets.id, { onDelete: 'cascade' }),
    metricId: uuid('metric_id')
      .notNull()
      .references(() => metricDefinitions.id, { onDelete: 'cascade' }),
    horizonDate: date('horizon_date').notNull(),
    predictedValue: numeric('predicted_value', { precision: 18, scale: 4 }).notNull(),
    lowerBound: numeric('lower_bound', { precision: 18, scale: 4 }),
    upperBound: numeric('upper_bound', { precision: 18, scale: 4 }),
    model: varchar('model', { length: 64 }).default('manual').notNull(),
    confidence: numeric('confidence', { precision: 5, scale: 2 }),
    status: predictionStatusEnum('status').default('draft').notNull(),
    createdAt,
    updatedAt,
  },
  (t) => [
    index('metric_predictions_metric_idx').on(t.metricId),
    index('metric_predictions_market_idx').on(t.marketId),
    index('metric_predictions_horizon_idx').on(t.horizonDate),
    index('metric_predictions_status_idx').on(t.status),
  ],
);
