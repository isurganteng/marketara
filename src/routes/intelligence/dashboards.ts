import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  dashboardWidgets,
  dashboards,
  marketInsights,
  marketReports,
  markets,
  merchants,
  metricDefinitions,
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
  assertTargetAccess,
  dateOnlySchema,
  getDashboard,
  getInsight,
  getReport,
  getWidget,
  intelligenceScopeCondition,
  percentageSchema,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const dashboardStatusSchema = z.enum(['active', 'inactive']);
const widgetTypeSchema = z.enum([
  'metric',
  'line_chart',
  'bar_chart',
  'pie_chart',
  'table',
  'map',
  'list',
]);
const insightTypeSchema = z.enum([
  'occupancy',
  'revenue',
  'traffic',
  'tenant',
  'trend',
  'anomaly',
  'benchmark',
]);
const insightSeveritySchema = z.enum(['info', 'low', 'medium', 'high', 'critical']);
const insightStatusSchema = z.enum(['new', 'reviewed', 'actioned', 'dismissed']);
const reportTypeSchema = z.enum(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'custom']);
const reportStatusSchema = z.enum(['draft', 'generating', 'ready', 'failed', 'archived']);

const dashboardListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  status: dashboardStatusSchema.optional(),
});
const dashboardCreateSchema = z.object({
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  description: z.string().trim().max(2000).optional(),
  layout: z.record(z.string(), z.unknown()).optional(),
  status: dashboardStatusSchema.default('active'),
});
const dashboardUpdateSchema = dashboardCreateSchema
  .omit({ merchantId: true, marketId: true })
  .partial();

const widgetListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(100),
  dashboardId: z.uuid().optional(),
  type: widgetTypeSchema.optional(),
});
const widgetCreateSchema = z.object({
  dashboardId: z.uuid(),
  code: codeSchema.optional(),
  type: widgetTypeSchema.default('metric'),
  title: z.string().trim().min(2).max(255),
  metricId: z.uuid().optional(),
  config: z.record(z.string(), z.unknown()).optional(),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  width: z.coerce.number().int().min(1).max(12).default(4),
  isActive: z.boolean().default(true),
});
const widgetUpdateSchema = widgetCreateSchema.omit({ dashboardId: true }).partial();

const insightListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  type: insightTypeSchema.optional(),
  severity: insightSeveritySchema.optional(),
  status: insightStatusSchema.optional(),
});
const insightCreateSchema = z.object({
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  type: insightTypeSchema.default('trend'),
  severity: insightSeveritySchema.default('info'),
  status: insightStatusSchema.default('new'),
  title: z.string().trim().min(2).max(255),
  summary: z.string().trim().max(4000).optional(),
  recommendation: z.string().trim().max(4000).optional(),
  periodStart: dateOnlySchema.optional(),
  periodEnd: dateOnlySchema.optional(),
  confidence: percentageSchema.optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});
const insightUpdateSchema = insightCreateSchema
  .omit({ merchantId: true, marketId: true })
  .partial();

const reportListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  reportType: reportTypeSchema.optional(),
  status: reportStatusSchema.optional(),
});
const reportCreateSchema = z.object({
  merchantId: z.uuid().optional(),
  marketId: z.uuid().optional(),
  title: z.string().trim().min(2).max(255),
  reportType: reportTypeSchema.default('monthly'),
  periodStart: dateOnlySchema.optional(),
  periodEnd: dateOnlySchema.optional(),
  status: reportStatusSchema.default('draft'),
  summary: z.record(z.string(), z.unknown()).optional(),
  fileUrl: z.string().trim().max(512).optional(),
});
const reportUpdateSchema = reportCreateSchema
  .omit({ merchantId: true, marketId: true })
  .partial();

export const intelligenceDashboardRoutes = new Hono<AppEnv>();

/* ---------------------------- Dashboards ------------------------------ */

intelligenceDashboardRoutes.get(
  '/dashboards',
  requirePermission('intelligence:read'),
  validate('query', dashboardListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(dashboards.deletedAt)];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      dashboards.merchantId,
      dashboards.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(dashboards.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(dashboards.marketId, query.marketId));
    if (query.status) conditions.push(eq(dashboards.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(dashboards.code, term),
          ilike(dashboards.name, term),
          ilike(dashboards.description, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: dashboards.id,
          merchantId: dashboards.merchantId,
          merchantName: merchants.businessName,
          marketId: dashboards.marketId,
          marketName: markets.name,
          code: dashboards.code,
          name: dashboards.name,
          description: dashboards.description,
          status: dashboards.status,
          createdAt: dashboards.createdAt,
        })
        .from(dashboards)
        .leftJoin(merchants, eq(merchants.id, dashboards.merchantId))
        .leftJoin(markets, eq(markets.id, dashboards.marketId))
        .where(where)
        .orderBy(desc(dashboards.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(dashboards).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceDashboardRoutes.post(
  '/dashboards',
  requirePermission('intelligence:write'),
  validate('json', dashboardCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertTargetAccess(body.merchantId, body.marketId, user, permissions, {
      manage: true,
    });
    const code = body.code ?? generateCode('DSH');
    const [existing] = await db
      .select({ id: dashboards.id })
      .from(dashboards)
      .where(and(eq(dashboards.code, code), isNull(dashboards.deletedAt)))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode dashboard sudah digunakan');

    const [created] = await db
      .insert(dashboards)
      .values({
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        code,
        name: body.name,
        description: body.description ?? null,
        layout: body.layout ?? null,
        status: body.status,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.dashboard.create',
      entityType: 'dashboard',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceDashboardRoutes.get(
  '/dashboards/:id',
  requirePermission('intelligence:read'),
  async (c) => {
    const { dashboard } = await getDashboard(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    const widgets = await db
      .select()
      .from(dashboardWidgets)
      .where(eq(dashboardWidgets.dashboardId, dashboard.id))
      .orderBy(asc(dashboardWidgets.sortOrder));
    return ok(c, { ...dashboard, widgets });
  },
);

intelligenceDashboardRoutes.patch(
  '/dashboards/:id',
  requirePermission('intelligence:write'),
  validate('json', dashboardUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { dashboard } = await getDashboard(c.req.param('id'), user, permissions);
    await assertTargetAccess(
      dashboard.merchantId,
      dashboard.marketId,
      user,
      permissions,
      { manage: true },
    );
    if (body.code && body.code !== dashboard.code) {
      const [existing] = await db
        .select({ id: dashboards.id })
        .from(dashboards)
        .where(and(eq(dashboards.code, body.code), isNull(dashboards.deletedAt)))
        .limit(1);
      if (existing) throw ApiError.conflict('Kode dashboard sudah digunakan');
    }
    const [updated] = await db
      .update(dashboards)
      .set(body)
      .where(eq(dashboards.id, dashboard.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.dashboard.update',
      entityType: 'dashboard',
      entityId: dashboard.id,
      oldValues: { code: dashboard.code, status: dashboard.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceDashboardRoutes.delete(
  '/dashboards/:id',
  requirePermission('intelligence:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { dashboard } = await getDashboard(c.req.param('id'), user, permissions);
    await assertTargetAccess(
      dashboard.merchantId,
      dashboard.marketId,
      user,
      permissions,
      { manage: true },
    );
    await db
      .update(dashboards)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(dashboards.id, dashboard.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.dashboard.delete',
      entityType: 'dashboard',
      entityId: dashboard.id,
      oldValues: { code: dashboard.code, name: dashboard.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: dashboard.id, deleted: true });
  },
);

/* ------------------------------ Widgets ------------------------------- */

intelligenceDashboardRoutes.get(
  '/widgets',
  requirePermission('intelligence:read'),
  validate('query', widgetListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      dashboards.merchantId,
      dashboards.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.dashboardId) {
      conditions.push(eq(dashboardWidgets.dashboardId, query.dashboardId));
    }
    if (query.type) conditions.push(eq(dashboardWidgets.type, query.type));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: dashboardWidgets.id,
          dashboardId: dashboardWidgets.dashboardId,
          dashboardName: dashboards.name,
          code: dashboardWidgets.code,
          type: dashboardWidgets.type,
          title: dashboardWidgets.title,
          metricId: dashboardWidgets.metricId,
          metricName: metricDefinitions.name,
          config: dashboardWidgets.config,
          sortOrder: dashboardWidgets.sortOrder,
          width: dashboardWidgets.width,
          isActive: dashboardWidgets.isActive,
        })
        .from(dashboardWidgets)
        .innerJoin(dashboards, eq(dashboards.id, dashboardWidgets.dashboardId))
        .leftJoin(metricDefinitions, eq(metricDefinitions.id, dashboardWidgets.metricId))
        .where(where)
        .orderBy(asc(dashboardWidgets.sortOrder))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(dashboardWidgets)
        .innerJoin(dashboards, eq(dashboards.id, dashboardWidgets.dashboardId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceDashboardRoutes.post(
  '/widgets',
  requirePermission('intelligence:write'),
  validate('json', widgetCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { dashboard } = await getDashboard(body.dashboardId, user, permissions);
    await assertTargetAccess(
      dashboard.merchantId,
      dashboard.marketId,
      user,
      permissions,
      { manage: true },
    );

    const code = body.code ?? generateCode('WGT');
    const [existing] = await db
      .select({ id: dashboardWidgets.id })
      .from(dashboardWidgets)
      .where(
        and(
          eq(dashboardWidgets.dashboardId, dashboard.id),
          eq(dashboardWidgets.code, code),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode widget sudah digunakan pada dashboard ini');
    if (body.metricId) {
      const [metric] = await db
        .select({ id: metricDefinitions.id })
        .from(metricDefinitions)
        .where(eq(metricDefinitions.id, body.metricId))
        .limit(1);
      if (!metric) throw ApiError.badRequest('Metrik tidak ditemukan');
    }

    const [created] = await db
      .insert(dashboardWidgets)
      .values({
        dashboardId: dashboard.id,
        code,
        type: body.type,
        title: body.title,
        metricId: body.metricId ?? null,
        config: body.config ?? null,
        sortOrder: body.sortOrder,
        width: body.width,
        isActive: body.isActive,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.widget.create',
      entityType: 'dashboard_widget',
      entityId: created!.id,
      newValues: { code: created!.code, title: created!.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceDashboardRoutes.patch(
  '/widgets/:id',
  requirePermission('intelligence:write'),
  validate('json', widgetUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { widget, dashboard } = await getWidget(
      c.req.param('id'),
      user,
      permissions,
    );
    await assertTargetAccess(
      dashboard.merchantId,
      dashboard.marketId,
      user,
      permissions,
      { manage: true },
    );
    const [updated] = await db
      .update(dashboardWidgets)
      .set(body)
      .where(eq(dashboardWidgets.id, widget.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.widget.update',
      entityType: 'dashboard_widget',
      entityId: widget.id,
      oldValues: { title: widget.title, type: widget.type },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceDashboardRoutes.delete(
  '/widgets/:id',
  requirePermission('intelligence:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { widget, dashboard } = await getWidget(
      c.req.param('id'),
      user,
      permissions,
    );
    await assertTargetAccess(
      dashboard.merchantId,
      dashboard.marketId,
      user,
      permissions,
      { manage: true },
    );
    await db.delete(dashboardWidgets).where(eq(dashboardWidgets.id, widget.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.widget.delete',
      entityType: 'dashboard_widget',
      entityId: widget.id,
      oldValues: { code: widget.code, title: widget.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: widget.id, deleted: true });
  },
);

/* ------------------------------ Insights ------------------------------ */

intelligenceDashboardRoutes.get(
  '/insights',
  requirePermission('intelligence:read'),
  validate('query', insightListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      marketInsights.merchantId,
      marketInsights.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(marketInsights.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(marketInsights.marketId, query.marketId));
    if (query.type) conditions.push(eq(marketInsights.type, query.type));
    if (query.severity) conditions.push(eq(marketInsights.severity, query.severity));
    if (query.status) conditions.push(eq(marketInsights.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(marketInsights.title, term),
          ilike(marketInsights.summary, term),
          ilike(marketInsights.recommendation, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: marketInsights.id,
          merchantId: marketInsights.merchantId,
          merchantName: merchants.businessName,
          marketId: marketInsights.marketId,
          marketName: markets.name,
          type: marketInsights.type,
          severity: marketInsights.severity,
          status: marketInsights.status,
          title: marketInsights.title,
          summary: marketInsights.summary,
          recommendation: marketInsights.recommendation,
          periodStart: marketInsights.periodStart,
          periodEnd: marketInsights.periodEnd,
          confidence: marketInsights.confidence,
          createdAt: marketInsights.createdAt,
        })
        .from(marketInsights)
        .leftJoin(merchants, eq(merchants.id, marketInsights.merchantId))
        .leftJoin(markets, eq(markets.id, marketInsights.marketId))
        .where(where)
        .orderBy(desc(marketInsights.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(marketInsights).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceDashboardRoutes.post(
  '/insights',
  requirePermission('intelligence:write'),
  validate('json', insightCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertTargetAccess(body.merchantId, body.marketId, user, permissions, {
      manage: true,
    });
    if (body.periodStart && body.periodEnd && body.periodStart > body.periodEnd) {
      throw ApiError.badRequest('Periode mulai tidak boleh melebihi periode akhir');
    }
    const [created] = await db
      .insert(marketInsights)
      .values({
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        type: body.type,
        severity: body.severity,
        status: body.status,
        title: body.title,
        summary: body.summary ?? null,
        recommendation: body.recommendation ?? null,
        periodStart: body.periodStart ?? null,
        periodEnd: body.periodEnd ?? null,
        confidence: body.confidence ?? null,
        metadata: body.metadata ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.insight.create',
      entityType: 'market_insight',
      entityId: created!.id,
      newValues: { title: created!.title, type: created!.type },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceDashboardRoutes.get(
  '/insights/:id',
  requirePermission('intelligence:read'),
  async (c) => {
    const { insight } = await getInsight(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, insight);
  },
);

intelligenceDashboardRoutes.patch(
  '/insights/:id',
  requirePermission('intelligence:write'),
  validate('json', insightUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { insight } = await getInsight(c.req.param('id'), user, permissions);
    await assertTargetAccess(insight.merchantId, insight.marketId, user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(marketInsights)
      .set(body)
      .where(eq(marketInsights.id, insight.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.insight.update',
      entityType: 'market_insight',
      entityId: insight.id,
      oldValues: { status: insight.status, severity: insight.severity },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const INSIGHT_ACTIONS: Record<string, string> = {
  review: 'reviewed',
  action: 'actioned',
  dismiss: 'dismissed',
};

intelligenceDashboardRoutes.post(
  '/insights/:id/:action',
  requirePermission('intelligence:write'),
  async (c) => {
    const action = c.req.param('action');
    const status = INSIGHT_ACTIONS[action];
    if (!status) throw ApiError.notFound('Aksi insight tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { insight } = await getInsight(c.req.param('id'), user, permissions);
    await assertTargetAccess(insight.merchantId, insight.marketId, user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(marketInsights)
      .set({ status: status as never })
      .where(eq(marketInsights.id, insight.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `intelligence.insight.${action}`,
      entityType: 'market_insight',
      entityId: insight.id,
      oldValues: { status: insight.status },
      newValues: { status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------- Reports ------------------------------ */

intelligenceDashboardRoutes.get(
  '/reports',
  requirePermission('intelligence:read'),
  validate('query', reportListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = intelligenceScopeCondition(
      user,
      permissions,
      marketReports.merchantId,
      marketReports.marketId,
    );
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(marketReports.merchantId, query.merchantId));
    if (query.marketId) conditions.push(eq(marketReports.marketId, query.marketId));
    if (query.reportType) conditions.push(eq(marketReports.reportType, query.reportType));
    if (query.status) conditions.push(eq(marketReports.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(marketReports.reportNumber, term),
          ilike(marketReports.title, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: marketReports.id,
          merchantId: marketReports.merchantId,
          merchantName: merchants.businessName,
          marketId: marketReports.marketId,
          marketName: markets.name,
          reportNumber: marketReports.reportNumber,
          title: marketReports.title,
          reportType: marketReports.reportType,
          periodStart: marketReports.periodStart,
          periodEnd: marketReports.periodEnd,
          status: marketReports.status,
          summary: marketReports.summary,
          fileUrl: marketReports.fileUrl,
          generatedAt: marketReports.generatedAt,
          createdAt: marketReports.createdAt,
        })
        .from(marketReports)
        .leftJoin(merchants, eq(merchants.id, marketReports.merchantId))
        .leftJoin(markets, eq(markets.id, marketReports.marketId))
        .where(where)
        .orderBy(desc(marketReports.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(marketReports).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

intelligenceDashboardRoutes.post(
  '/reports',
  requirePermission('intelligence:write'),
  validate('json', reportCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertTargetAccess(body.merchantId, body.marketId, user, permissions, {
      manage: true,
    });
    if (body.periodStart && body.periodEnd && body.periodStart > body.periodEnd) {
      throw ApiError.badRequest('Periode mulai tidak boleh melebihi periode akhir');
    }
    const [created] = await db
      .insert(marketReports)
      .values({
        merchantId: body.merchantId ?? null,
        marketId: body.marketId ?? null,
        reportNumber: generateCode('RPT'),
        title: body.title,
        reportType: body.reportType,
        periodStart: body.periodStart ?? null,
        periodEnd: body.periodEnd ?? null,
        status: body.status,
        summary: body.summary ?? null,
        fileUrl: body.fileUrl ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.report.create',
      entityType: 'market_report',
      entityId: created!.id,
      newValues: { reportNumber: created!.reportNumber, title: created!.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

intelligenceDashboardRoutes.get(
  '/reports/:id',
  requirePermission('intelligence:read'),
  async (c) => {
    const { report } = await getReport(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, report);
  },
);

intelligenceDashboardRoutes.patch(
  '/reports/:id',
  requirePermission('intelligence:write'),
  validate('json', reportUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { report } = await getReport(c.req.param('id'), user, permissions);
    await assertTargetAccess(report.merchantId, report.marketId, user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(marketReports)
      .set(body)
      .where(eq(marketReports.id, report.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.report.update',
      entityType: 'market_report',
      entityId: report.id,
      oldValues: { status: report.status, title: report.title },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceDashboardRoutes.post(
  '/reports/:id/generate',
  requirePermission('intelligence:write'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { report } = await getReport(c.req.param('id'), user, permissions);
    await assertTargetAccess(report.merchantId, report.marketId, user, permissions, {
      manage: true,
    });
    if (report.status === 'archived') {
      throw ApiError.conflict('Laporan yang diarsipkan tidak dapat dibuat ulang');
    }
    const generatedAt = new Date();
    const [updated] = await db
      .update(marketReports)
      .set({
        status: 'ready',
        generatedAt,
        summary: report.summary ?? {
          generated: true,
          generatedAt: generatedAt.toISOString(),
          periodStart: report.periodStart,
          periodEnd: report.periodEnd,
        },
      })
      .where(eq(marketReports.id, report.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.report.generate',
      entityType: 'market_report',
      entityId: report.id,
      oldValues: { status: report.status },
      newValues: { status: 'ready' },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

intelligenceDashboardRoutes.post(
  '/reports/:id/archive',
  requirePermission('intelligence:write'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { report } = await getReport(c.req.param('id'), user, permissions);
    await assertTargetAccess(report.merchantId, report.marketId, user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(marketReports)
      .set({ status: 'archived' })
      .where(eq(marketReports.id, report.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'intelligence.report.archive',
      entityType: 'market_report',
      entityId: report.id,
      oldValues: { status: report.status },
      newValues: { status: 'archived' },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);
