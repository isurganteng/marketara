import { and, eq, inArray, isNull, or, type SQL } from 'drizzle-orm';
import type { AnyPgColumn } from 'drizzle-orm/pg-core';
import { z } from 'zod';
import { db } from '../../db';
import {
  affiliateConversions,
  affiliateEnrollments,
  affiliateLinks,
  affiliatePayouts,
  affiliatePrograms,
  affiliates,
  crossMerchantBundleItems,
  crossMerchantBundleOrders,
  crossMerchantBundles,
  merchants,
} from '../../db/schema';
import { assertMerchantAccess, isPlatformAdmin, merchantScopeCondition } from '../../lib/access';
import { ApiError } from '../../lib/errors';
import type { AuthUser } from '../../types';

export const numericSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine(
    (value) => value.trim() !== '' && !Number.isNaN(Number(value)) && Number(value) >= 0,
    'Harus berupa angka >= 0',
  );

export const positiveNumericSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine(
    (value) => value.trim() !== '' && !Number.isNaN(Number(value)) && Number(value) > 0,
    'Harus berupa angka lebih dari 0',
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

export function accessibleMerchantIds(user: AuthUser, permissions: Set<string>) {
  return db
    .select({ id: merchants.id })
    .from(merchants)
    .where(and(merchantScopeCondition(user, permissions), isNull(merchants.deletedAt)));
}

/** Scope tabel yang dimiliki langsung merchant. */
export function crossMerchantScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
  merchantColumn: AnyPgColumn,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return inArray(merchantColumn, accessibleMerchantIds(user, permissions));
}

/** Bundel global (kurator null) dapat dilihat semua pengguna login. */
export function bundleScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return or(
    isNull(crossMerchantBundles.curatorMerchantId),
    inArray(crossMerchantBundles.curatorMerchantId, accessibleMerchantIds(user, permissions)),
  );
}

export function bundleOrderScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return or(
    isNull(crossMerchantBundleOrders.curatorMerchantId),
    inArray(
      crossMerchantBundleOrders.curatorMerchantId,
      accessibleMerchantIds(user, permissions),
    ),
  );
}

export function assertCrossAccess(
  merchantId: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  return assertMerchantAccess(merchantId, user, permissions, options);
}

export async function assertBundleAccess(
  bundle: { curatorMerchantId: string | null },
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  if (isPlatformAdmin(permissions)) return;
  if (bundle.curatorMerchantId) {
    await assertMerchantAccess(bundle.curatorMerchantId, user, permissions, options);
    return;
  }
  throw ApiError.forbidden('Bundel global hanya dapat dikelola admin platform');
}

export async function getBundle(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = bundleScopeCondition(user, permissions);
  const conditions: SQL[] = [
    eq(crossMerchantBundles.id, id),
    isNull(crossMerchantBundles.deletedAt),
  ];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(crossMerchantBundles)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Bundel tidak ditemukan');
  if (options.manage) await assertBundleAccess(row, user, permissions, options);
  return row;
}

export async function getBundleItem(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const [row] = await db
    .select({ item: crossMerchantBundleItems, bundle: crossMerchantBundles })
    .from(crossMerchantBundleItems)
    .innerJoin(
      crossMerchantBundles,
      eq(crossMerchantBundles.id, crossMerchantBundleItems.bundleId),
    )
    .where(
      and(
        eq(crossMerchantBundleItems.id, id),
        isNull(crossMerchantBundles.deletedAt),
        bundleScopeCondition(user, permissions) ?? undefined,
      ),
    )
    .limit(1);
  if (!row) throw ApiError.notFound('Item bundel tidak ditemukan');
  if (options.manage) await assertBundleAccess(row.bundle, user, permissions, options);
  return row;
}

export async function getBundleOrder(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = bundleOrderScopeCondition(user, permissions);
  const conditions: SQL[] = [eq(crossMerchantBundleOrders.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(crossMerchantBundleOrders)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Pesanan bundel tidak ditemukan');
  if (options.manage) {
    await assertBundleAccess(
      { curatorMerchantId: row.curatorMerchantId },
      user,
      permissions,
      options,
    );
  }
  return row;
}

export async function getProgram(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = crossMerchantScopeCondition(
    user,
    permissions,
    affiliatePrograms.merchantId,
  );
  const conditions: SQL[] = [eq(affiliatePrograms.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(affiliatePrograms)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Program afiliasi tidak ditemukan');
  return row;
}

export async function getAffiliate(id: string, user: AuthUser, permissions: Set<string>) {
  const row = await db.query.affiliates.findFirst({
    where: and(eq(affiliates.id, id), isNull(affiliates.deletedAt)),
  });
  if (!row) throw ApiError.notFound('Afiliasi tidak ditemukan');
  void user;
  void permissions;
  return row;
}

export async function getEnrollment(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = crossMerchantScopeCondition(
    user,
    permissions,
    affiliateEnrollments.merchantId,
  );
  const conditions: SQL[] = [eq(affiliateEnrollments.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(affiliateEnrollments)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Pendaftaran afiliasi tidak ditemukan');
  return row;
}

export async function getLink(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = crossMerchantScopeCondition(user, permissions, affiliateLinks.merchantId);
  const conditions: SQL[] = [eq(affiliateLinks.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(affiliateLinks)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Tautan afiliasi tidak ditemukan');
  return row;
}

export async function getConversion(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = crossMerchantScopeCondition(
    user,
    permissions,
    affiliateConversions.merchantId,
  );
  const conditions: SQL[] = [eq(affiliateConversions.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(affiliateConversions)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Konversi afiliasi tidak ditemukan');
  return row;
}

export async function getPayout(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const scope = crossMerchantScopeCondition(user, permissions, affiliatePayouts.merchantId);
  const conditions: SQL[] = [eq(affiliatePayouts.id, id)];
  if (scope) conditions.push(scope);
  const [row] = await db
    .select()
    .from(affiliatePayouts)
    .where(and(...conditions))
    .limit(1);
  if (!row) throw ApiError.notFound('Pembayaran komisi tidak ditemukan');
  return row;
}

export function calculateCommission(
  program: {
    commissionType: 'percentage' | 'fixed' | 'tiered';
    commissionRate: string;
    fixedCommission: string;
  },
  orderAmount: number,
) {
  if (program.commissionType === 'fixed') return Number(program.fixedCommission).toFixed(2);
  if (program.commissionType === 'tiered') {
    const rate = orderAmount >= 10_000_000 ? Number(program.commissionRate) + 2 : Number(program.commissionRate);
    return ((orderAmount * rate) / 100).toFixed(2);
  }
  return ((orderAmount * Number(program.commissionRate)) / 100).toFixed(2);
}
