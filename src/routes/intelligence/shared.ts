import { and, eq, inArray, isNull, or, type SQL } from 'drizzle-orm';
import type { AnyPgColumn, PgTable } from 'drizzle-orm/pg-core';
import { z } from 'zod';
import { db } from '../../db';
import {
  dashboardWidgets,
  dashboards,
  marketBenchmarks,
  marketInsights,
  marketReports,
  markets,
  merchants,
  metricPredictions,
  metricSnapshots,
  organizationMembers,
} from '../../db/schema';
import {
  assertMerchantAccess,
  assertOrganizationAccess,
  isPlatformAdmin,
  merchantScopeCondition,
} from '../../lib/access';
import { ApiError } from '../../lib/errors';
import type { AuthUser } from '../../types';

export const numericSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine(
    (value) => value.trim() !== '' && !Number.isNaN(Number(value)),
    'Harus berupa angka',
  );

export const nonNegativeNumericSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine(
    (value) => value.trim() !== '' && !Number.isNaN(Number(value)) && Number(value) >= 0,
    'Harus berupa angka >= 0',
  );

export const percentageSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine(
    (value) =>
      value.trim() !== '' &&
      !Number.isNaN(Number(value)) &&
      Number(value) >= 0 &&
      Number(value) <= 100,
    'Persentase harus antara 0 dan 100',
  );

export const dateOnlySchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Gunakan format YYYY-MM-DD');

function accessibleMerchantIds(user: AuthUser, permissions: Set<string>) {
  return db
    .select({ id: merchants.id })
    .from(merchants)
    .where(and(merchantScopeCondition(user, permissions), isNull(merchants.deletedAt)));
}

function accessibleMarketIds(user: AuthUser) {
  const orgIds = db
    .select({ id: organizationMembers.organizationId })
    .from(organizationMembers)
    .where(
      and(
        eq(organizationMembers.userId, user.id),
        eq(organizationMembers.status, 'active'),
      ),
    );
  return db
    .select({ id: markets.id })
    .from(markets)
    .where(and(inArray(markets.organizationId, orgIds), isNull(markets.deletedAt)));
}

/**
 * Scope data intelijen: merchant yang boleh diakses ATAU pasar milik
 * organisasi tempat pengguna menjadi anggota aktif.
 */
export function intelligenceScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
  merchantColumn: AnyPgColumn,
  marketColumn: AnyPgColumn,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return or(
    inArray(merchantColumn, accessibleMerchantIds(user, permissions)),
    inArray(marketColumn, accessibleMarketIds(user)),
  );
}

export async function assertTargetAccess(
  merchantId: string | null | undefined,
  marketId: string | null | undefined,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  if (isPlatformAdmin(permissions)) return;

  if (merchantId) {
    try {
      await assertMerchantAccess(merchantId, user, permissions, options);
      return;
    } catch {
      // Lanjut periksa akses pasar.
    }
  }
  if (marketId) {
    const [market] = await db
      .select({ organizationId: markets.organizationId })
      .from(markets)
      .where(and(eq(markets.id, marketId), isNull(markets.deletedAt)))
      .limit(1);
    if (market?.organizationId) {
      try {
        await assertOrganizationAccess(market.organizationId, user, permissions, options);
        return;
      } catch {
        // jatuh ke error di bawah
      }
    }
  }
  throw ApiError.forbidden('Tidak memiliki akses ke data intelijen ini');
}

async function scopedRecord<TTable extends PgTable>(
  table: TTable,
  idColumn: AnyPgColumn,
  merchantColumn: AnyPgColumn,
  marketColumn: AnyPgColumn,
  id: string,
  label: string,
  user: AuthUser,
  permissions: Set<string>,
): Promise<TTable['$inferSelect']> {
  const scope = intelligenceScopeCondition(
    user,
    permissions,
    merchantColumn,
    marketColumn,
  );
  const conditions: SQL[] = [eq(idColumn, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(table as never)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound(`${label} tidak ditemukan`);
  return row as TTable['$inferSelect'];
}

export async function getSnapshot(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const snapshot = await scopedRecord(
    metricSnapshots,
    metricSnapshots.id,
    metricSnapshots.merchantId,
    metricSnapshots.marketId,
    id,
    'Snapshot metrik',
    user,
    permissions,
  );
  return { snapshot };
}

export async function getDashboard(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const scope = intelligenceScopeCondition(
    user,
    permissions,
    dashboards.merchantId,
    dashboards.marketId,
  );
  const conditions: SQL[] = [eq(dashboards.id, id), isNull(dashboards.deletedAt)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(dashboards)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Dashboard tidak ditemukan');
  return { dashboard: row };
}

export async function getWidget(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const scope = intelligenceScopeCondition(
    user,
    permissions,
    dashboards.merchantId,
    dashboards.marketId,
  );
  const conditions: SQL[] = [eq(dashboardWidgets.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select({ widget: dashboardWidgets, dashboard: dashboards })
    .from(dashboardWidgets)
    .innerJoin(dashboards, eq(dashboards.id, dashboardWidgets.dashboardId))
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Widget dashboard tidak ditemukan');
  return row;
}

export async function getInsight(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const insight = await scopedRecord(
    marketInsights,
    marketInsights.id,
    marketInsights.merchantId,
    marketInsights.marketId,
    id,
    'Insight pasar',
    user,
    permissions,
  );
  return { insight };
}

export async function getReport(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const report = await scopedRecord(
    marketReports,
    marketReports.id,
    marketReports.merchantId,
    marketReports.marketId,
    id,
    'Laporan pasar',
    user,
    permissions,
  );
  return { report };
}

export async function getBenchmark(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const benchmark = await scopedRecord(
    marketBenchmarks,
    marketBenchmarks.id,
    marketBenchmarks.merchantId,
    marketBenchmarks.marketId,
    id,
    'Benchmark',
    user,
    permissions,
  );
  return { benchmark };
}

export async function getPrediction(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  const prediction = await scopedRecord(
    metricPredictions,
    metricPredictions.id,
    metricPredictions.merchantId,
    metricPredictions.marketId,
    id,
    'Prediksi metrik',
    user,
    permissions,
  );
  return { prediction };
}
