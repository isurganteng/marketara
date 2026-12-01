import {
  and,
  asc,
  count,
  desc,
  eq,
  gte,
  ilike,
  inArray,
  isNull,
  lte,
  or,
  type SQL,
} from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  marketBenchmarks,
  markets,
  merchants,
  metricDefinitions,
  metricPredictions,
  metricSnapshots,
} from '../../db/schema';
import { writeAuditLog } from '../../lib/audit';
import type { AppEnv } from '../../lib/app-env';
import { ApiError } from '../../lib/errors';
import { getPagination, ok, paginated } from '../../lib/http';
import { validate } from '../../lib/validator';
import { requirePermission } from '../../middleware/auth';
import { getClientIp } from '../../services/auth';
import {
  assertTargetAccess,
  dateOnlySchema,
  getBenchmark,
  getPrediction,
  getSnapshot,
  intelligenceScopeCondition,
  nonNegativeNumericSchema,
  numericSchema,
  percentageSchema,
} from './shared';

const categorySchema = z.enum([
  'occupancy',
  'revenue',
  'traffic',
  'tenant',
  'operations',
  'finance',
  'customer',
  'other',
]);
const aggregationSchema = z.enum(['sum', 'avg', 'min', 'max', 'count', 'ratio']);
const predictionStatusSchema = z.enum(['draft', 'published', 'archived']);

const metricListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  category: categorySchema.optional(),
  isActive: z
    .enum(['true', 'false'])
    .transform((value) => value === 'true')
    .optional(),
});
const metricCreateSchema = z.object({
  key: z
    .string()
    .trim()
    .min(2)
    .max(64)
    .regex(/^[a-z0-9_.]+$/, 'Gunakan huruf kecil, angka, titik, atau garis bawah'),
  name: z.string().trim().min(2).max(128),
  description: z.string().trim().max(2000).optional(),
  category: categorySchema.default('other'),
  unit: z.string().trim().max(32).optional(),
  aggregation: aggregationSchema.default('sum'),
  isActive: z.boolean().default(true),
});
const metricUpdateSchema = metricCreateSchema.partial();

const snapshotListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  metricId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  dateFrom: dateOnlySchema.optional(),
  dateTo: dateOnlySchema.optional(),
});
const snapshotCreateSchema = z.object({
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  metricId: z.uuid(),
  periodDate: dateOnlySchema,
  value: numericSchema,
  dimension: z.record(z.string(), z.unknown()).optional(),
  source: z.string().trim().max(64).default('manual'),
});
const snapshotUpdateSchema = z.object({
  periodDate: dateOnlySchema.optional(),
  value: numericSchema.optional(),
  dimension: z.record(z.string(), z.unknown()).optional().nullable(),
  source: z.string().trim().max(64).optional(),
});

const benchmarkListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  metricId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  cohort: z.string().trim().max(64).optional(),
});
const benchmarkCreateSchema = z.object({
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  metricId: z.uuid(),
  periodDate: dateOnlySchema,
  value: numericSchema,
  percentile: percentageSchema.optional(),
  cohort: z.string().trim().max(64).optional(),
});
const benchmarkUpdateSchema = z.object({
  periodDate: dateOnlySchema.optional(),
  value: numericSchema.optional(),
  percentile: percentageSchema.optional().nullable(),
  cohort: z.string().trim().max(64).optional().nullable(),
});

const predictionListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  metricId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  status: predictionStatusSchema.optional(),
});
const predictionCreateSchema = z.object({
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  metricId: z.uuid(),
  horizonDate: dateOnlySchema,
  predictedValue: numericSchema,
  lowerBound: numericSchema.optional(),
  upperBound: numericSchema.optional(),
  model: z.string().trim().max(64).default('manual'),
  confidence: percentageSchema.optional(),
  status: predictionStatusSchema.default('draft'),
});
const predictionUpdateSchema = predictionCreateSchema
  .omit({ merchantId: true, marketId: true, metricId: true })
  .partial();

export const intelligenceAnalyticsRoutes = new Hono<AppEnv>();

/* ---------------------------- Metrics -------------------------------- */

intelligenceAnalyticsRoutes.get(
  '/metrics',
  requirePermission('intelligence:read'),
  validate('query', metricListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.category) conditions.push(eq(metricDefinitions.category, query.category));
    if (query.isActive !== undefined) {
      conditions.push(eq(metricDefinitions.isActive, query.isActive));
    }
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(metricDefinitions.key, term),
          ilike(metricDefinitions.name, term),
          ilike(metricDefinitions.description, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select()
        .from(metricDefinitions)
        .where(where)
        .orderBy(asc(metricDefinitions.name))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(metricDefinitions).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceAnalyticsRoutes.post(
  '/metrics',
  requirePermission('intelligence:manage'),
  validate('json', metricCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const [existing] = await db
      .select({ id: metricDefinitions.id })
      .from(metricDefinitions)
      .where(eq(metricDefinitions.key, body.key))
      .limit(1);
    if (existing) throw ApiError.conflict('Key metrik sudah digunakan');

    const [created] = await db
      .insert(metricDefinitions)
      .values({
        key: body.key,
        name: body.name,
        description: body.description ?? null,
        category: body.category,
        unit: body.unit ?? null,
        aggregation: body.aggregation,
        isActive: body.isActive,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.metric.create',
      entityType: 'metric_definition',
      entityId: created!.id,
      newValues: { key: created!.key, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceAnalyticsRoutes.patch(
  '/metrics/:id',
  requirePermission('intelligence:manage'),
  validate('json', metricUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const [metric] = await db
      .select()
      .from(metricDefinitions)
      .where(eq(metricDefinitions.id, c.req.param('id')))
      .limit(1);
    if (!metric) throw ApiError.notFound('Metrik tidak ditemukan');
    if (body.key && body.key !== metric.key) {
      const [existing] = await db
        .select({ id: metricDefinitions.id })
        .from(metricDefinitions)
        .where(eq(metricDefinitions.key, body.key))
        .limit(1);
      if (existing) throw ApiError.conflict('Key metrik sudah digunakan');
    }
    const [updated] = await db
      .update(metricDefinitions)
      .set(body)
      .where(eq(metricDefinitions.id, metric.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.metric.update',
      entityType: 'metric_definition',
      entityId: metric.id,
      oldValues: { key: metric.key },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceAnalyticsRoutes.delete(
  '/metrics/:id',
  requirePermission('intelligence:manage'),
  async (c) => {
    const user = c.get('user');
    const [metric] = await db
      .select()
      .from(metricDefinitions)
      .where(eq(metricDefinitions.id, c.req.param('id')))
      .limit(1);
    if (!metric) throw ApiError.notFound('Metrik tidak ditemukan');
    await db.delete(metricDefinitions).where(eq(metricDefinitions.id, metric.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.metric.delete',
      entityType: 'metric_definition',
      entityId: metric.id,
      oldValues: { key: metric.key, name: metric.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: metric.id, deleted: true });
  },
);

intelligenceAnalyticsRoutes.get(
  '/metric-options',
  requirePermission('intelligence:read'),
  async (c) => {
    const rows = await db
      .select({
        id: metricDefinitions.id,
        key: metricDefinitions.key,
        name: metricDefinitions.name,
        unit: metricDefinitions.unit,
        aggregation: metricDefinitions.aggregation,
      })
      .from(metricDefinitions)
      .where(eq(metricDefinitions.isActive, true))
      .orderBy(asc(metricDefinitions.name))
      .limit(200);
    return ok(c, rows);
  },
);

/* ---------------------------- Snapshots ------------------------------ */

intelligenceAnalyticsRoutes.get(
  '/snapshots',
  requirePermission('intelligence:read'),
  validate('query', snapshotListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      metricSnapshots.merchantId,
      metricSnapshots.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.metricId) conditions.push(eq(metricSnapshots.metricId, query.metricId));
    if (query.merchantId) conditions.push(eq(metricSnapshots.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(metricSnapshots.marketId, query.marketId));
    if (query.dateFrom) conditions.push(gte(metricSnapshots.periodDate, query.dateFrom));
    if (query.dateTo) conditions.push(lte(metricSnapshots.periodDate, query.dateTo));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: metricSnapshots.id,
          merchantId: metricSnapshots.merchantId,
          merchantName: merchants.businessName,
          marketId: metricSnapshots.marketId,
          marketName: markets.name,
          metricId: metricSnapshots.metricId,
          metricKey: metricDefinitions.key,
          metricName: metricDefinitions.name,
          unit: metricDefinitions.unit,
          periodDate: metricSnapshots.periodDate,
          value: metricSnapshots.value,
          dimension: metricSnapshots.dimension,
          source: metricSnapshots.source,
          createdAt: metricSnapshots.createdAt,
        })
        .from(metricSnapshots)
        .innerJoin(metricDefinitions, eq(metricDefinitions.id, metricSnapshots.metricId))
        .leftJoin(merchants, eq(merchants.id, metricSnapshots.merchantId))
        .leftJoin(markets, eq(markets.id, metricSnapshots.marketId))
        .where(where)
        .orderBy(desc(metricSnapshots.periodDate))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(metricSnapshots)
        .innerJoin(metricDefinitions, eq(metricDefinitions.id, metricSnapshots.metricId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceAnalyticsRoutes.post(
  '/snapshots',
  requirePermission('intelligence:write'),
  validate('json', snapshotCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertTargetAccess(body.merchantId, body.marketId, user, permissions, {
      manage: true,
    });
    const [metric] = await db
      .select({ id: metricDefinitions.id })
      .from(metricDefinitions)
      .where(eq(metricDefinitions.id, body.metricId))
      .limit(1);
    if (!metric) throw ApiError.badRequest('Metrik tidak ditemukan');

    const [created] = await db
      .insert(metricSnapshots)
      .values({
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        metricId: body.metricId,
        periodDate: body.periodDate,
        value: body.value,
        dimension: body.dimension ?? null,
        source: body.source,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.snapshot.create',
      entityType: 'metric_snapshot',
      entityId: created!.id,
      newValues: { metricId: created!.metricId, periodDate: created!.periodDate },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceAnalyticsRoutes.patch(
  '/snapshots/:id',
  requirePermission('intelligence:write'),
  validate('json', snapshotUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { snapshot } = await getSnapshot(c.req.param('id'), user, permissions);
    await assertTargetAccess(
      snapshot.merchantId,
      snapshot.marketId,
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(metricSnapshots)
      .set(body)
      .where(eq(metricSnapshots.id, snapshot.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.snapshot.update',
      entityType: 'metric_snapshot',
      entityId: snapshot.id,
      oldValues: { value: snapshot.value },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceAnalyticsRoutes.delete(
  '/snapshots/:id',
  requirePermission('intelligence:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { snapshot } = await getSnapshot(c.req.param('id'), user, permissions);
    await assertTargetAccess(snapshot.merchantId, snapshot.marketId, user, permissions, {
      manage: true,
    });
    await db.delete(metricSnapshots).where(eq(metricSnapshots.id, snapshot.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.snapshot.delete',
      entityType: 'metric_snapshot',
      entityId: snapshot.id,
      oldValues: { metricId: snapshot.metricId, periodDate: snapshot.periodDate },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: snapshot.id, deleted: true });
  },
);

/* ---------------------------- Benchmarks ----------------------------- */

intelligenceAnalyticsRoutes.get(
  '/benchmarks',
  requirePermission('intelligence:read'),
  validate('query', benchmarkListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      marketBenchmarks.merchantId,
      marketBenchmarks.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.metricId) conditions.push(eq(marketBenchmarks.metricId, query.metricId));
    if (query.merchantId) conditions.push(eq(marketBenchmarks.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(marketBenchmarks.marketId, query.marketId));
    if (query.cohort) conditions.push(eq(marketBenchmarks.cohort, query.cohort));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: marketBenchmarks.id,
          merchantId: marketBenchmarks.merchantId,
          merchantName: merchants.businessName,
          marketId: marketBenchmarks.marketId,
          marketName: markets.name,
          metricId: marketBenchmarks.metricId,
          metricKey: metricDefinitions.key,
          metricName: metricDefinitions.name,
          periodDate: marketBenchmarks.periodDate,
          value: marketBenchmarks.value,
          percentile: marketBenchmarks.percentile,
          cohort: marketBenchmarks.cohort,
          createdAt: marketBenchmarks.createdAt,
        })
        .from(marketBenchmarks)
        .innerJoin(metricDefinitions, eq(metricDefinitions.id, marketBenchmarks.metricId))
        .leftJoin(merchants, eq(merchants.id, marketBenchmarks.merchantId))
        .leftJoin(markets, eq(markets.id, marketBenchmarks.marketId))
        .where(where)
        .orderBy(desc(marketBenchmarks.periodDate))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(marketBenchmarks)
        .innerJoin(metricDefinitions, eq(metricDefinitions.id, marketBenchmarks.metricId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceAnalyticsRoutes.post(
  '/benchmarks',
  requirePermission('intelligence:write'),
  validate('json', benchmarkCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertTargetAccess(body.merchantId, body.marketId, user, permissions, {
      manage: true,
    });
    const [created] = await db
      .insert(marketBenchmarks)
      .values({
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        metricId: body.metricId,
        periodDate: body.periodDate,
        value: body.value,
        percentile: body.percentile ?? null,
        cohort: body.cohort ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.benchmark.create',
      entityType: 'market_benchmark',
      entityId: created!.id,
      newValues: { metricId: created!.metricId, periodDate: created!.periodDate },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceAnalyticsRoutes.patch(
  '/benchmarks/:id',
  requirePermission('intelligence:write'),
  validate('json', benchmarkUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { benchmark } = await getBenchmark(c.req.param('id'), user, permissions);
    await assertTargetAccess(
      benchmark.merchantId,
      benchmark.marketId,
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(marketBenchmarks)
      .set(body)
      .where(eq(marketBenchmarks.id, benchmark.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.benchmark.update',
      entityType: 'market_benchmark',
      entityId: benchmark.id,
      oldValues: { value: benchmark.value },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceAnalyticsRoutes.delete(
  '/benchmarks/:id',
  requirePermission('intelligence:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { benchmark } = await getBenchmark(c.req.param('id'), user, permissions);
    await assertTargetAccess(benchmark.merchantId, benchmark.marketId, user, permissions, {
      manage: true,
    });
    await db.delete(marketBenchmarks).where(eq(marketBenchmarks.id, benchmark.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.benchmark.delete',
      entityType: 'market_benchmark',
      entityId: benchmark.id,
      oldValues: { metricId: benchmark.metricId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: benchmark.id, deleted: true });
  },
);

/* ---------------------------- Predictions ---------------------------- */

intelligenceAnalyticsRoutes.get(
  '/predictions',
  requirePermission('intelligence:read'),
  validate('query', predictionListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      metricPredictions.merchantId,
      metricPredictions.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.metricId) conditions.push(eq(metricPredictions.metricId, query.metricId));
    if (query.merchantId) conditions.push(eq(metricPredictions.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(metricPredictions.marketId, query.marketId));
    if (query.status) conditions.push(eq(metricPredictions.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: metricPredictions.id,
          merchantId: metricPredictions.merchantId,
          merchantName: merchants.businessName,
          marketId: metricPredictions.marketId,
          marketName: markets.name,
          metricId: metricPredictions.metricId,
          metricKey: metricDefinitions.key,
          metricName: metricDefinitions.name,
          horizonDate: metricPredictions.horizonDate,
          predictedValue: metricPredictions.predictedValue,
          lowerBound: metricPredictions.lowerBound,
          upperBound: metricPredictions.upperBound,
          model: metricPredictions.model,
          confidence: metricPredictions.confidence,
          status: metricPredictions.status,
        })
        .from(metricPredictions)
        .innerJoin(metricDefinitions, eq(metricDefinitions.id, metricPredictions.metricId))
        .leftJoin(merchants, eq(merchants.id, metricPredictions.merchantId))
        .leftJoin(markets, eq(markets.id, metricPredictions.marketId))
        .where(where)
        .orderBy(asc(metricPredictions.horizonDate))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(metricPredictions)
        .innerJoin(metricDefinitions, eq(metricDefinitions.id, metricPredictions.metricId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceAnalyticsRoutes.post(
  '/predictions',
  requirePermission('intelligence:write'),
  validate('json', predictionCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertTargetAccess(body.merchantId, body.marketId, user, permissions, {
      manage: true,
    });
    const [created] = await db
      .insert(metricPredictions)
      .values({
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        metricId: body.metricId,
        horizonDate: body.horizonDate,
        predictedValue: body.predictedValue,
        lowerBound: body.lowerBound ?? null,
        upperBound: body.upperBound ?? null,
        model: body.model,
        confidence: body.confidence ?? null,
        status: body.status,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.prediction.create',
      entityType: 'metric_prediction',
      entityId: created!.id,
      newValues: { metricId: created!.metricId, horizonDate: created!.horizonDate },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceAnalyticsRoutes.patch(
  '/predictions/:id',
  requirePermission('intelligence:write'),
  validate('json', predictionUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { prediction } = await getPrediction(c.req.param('id'), user, permissions);
    await assertTargetAccess(
      prediction.merchantId,
      prediction.marketId,
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(metricPredictions)
      .set(body)
      .where(eq(metricPredictions.id, prediction.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.prediction.update',
      entityType: 'metric_prediction',
      entityId: prediction.id,
      oldValues: { status: prediction.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const PREDICTION_ACTIONS: Record<string, string> = {
  publish: 'published',
  archive: 'archived',
};

intelligenceAnalyticsRoutes.post(
  '/predictions/:id/:action',
  requirePermission('intelligence:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = PREDICTION_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi prediksi tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { prediction } = await getPrediction(c.req.param('id'), user, permissions);
    await assertTargetAccess(
      prediction.merchantId,
      prediction.marketId,
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(metricPredictions)
      .set({ status: status as never })
      .where(eq(metricPredictions.id, prediction.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `intelligence.prediction.${action}`,
      entityType: 'metric_prediction',
      entityId: prediction.id,
      oldValues: { status: prediction.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);
