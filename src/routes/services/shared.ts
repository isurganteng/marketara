import { and, eq, inArray, isNull, or, type SQL } from 'drizzle-orm';
import type { AnyPgColumn } from 'drizzle-orm/pg-core';
import { z } from 'zod';
import { db } from '../../db';
import {
  merchants,
  serviceContracts,
  serviceListings,
  servicePackages,
  serviceProviders,
  serviceQuotes,
  serviceRequests,
  serviceReviews,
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

export const dateOnlySchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Gunakan format YYYY-MM-DD');

export const ratingSchema = z.coerce.number().int().min(1).max(5);

function accessibleMerchantIds(user: AuthUser, permissions: Set<string>) {
  const condition = merchantScopeCondition(user, permissions);
  return db
    .select({ id: merchants.id })
    .from(merchants)
    .where(and(condition, isNull(merchants.deletedAt)));
}

function accessibleProviderIds(user: AuthUser, permissions: Set<string>) {
  return db
    .select({ id: serviceProviders.id })
    .from(serviceProviders)
    .where(inArray(serviceProviders.merchantId, accessibleMerchantIds(user, permissions)));
}

/** Scope untuk tabel yang dimiliki langsung oleh merchant (penyedia, listing). */
export function serviceMerchantScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
  column: AnyPgColumn,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return inArray(column, accessibleMerchantIds(user, permissions));
}

export function requestScopeCondition(user: AuthUser, permissions: Set<string>): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return or(
    inArray(serviceRequests.merchantId, accessibleMerchantIds(user, permissions)),
    inArray(serviceRequests.providerId, accessibleProviderIds(user, permissions)),
  );
}

export function contractScopeCondition(user: AuthUser, permissions: Set<string>): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return or(
    inArray(serviceContracts.merchantId, accessibleMerchantIds(user, permissions)),
    inArray(serviceContracts.providerId, accessibleProviderIds(user, permissions)),
  );
}

export function reviewScopeCondition(user: AuthUser, permissions: Set<string>): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return or(
    inArray(serviceReviews.merchantId, accessibleMerchantIds(user, permissions)),
    inArray(serviceReviews.providerId, accessibleProviderIds(user, permissions)),
  );
}

export function assertServiceAccess(
  merchantId: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  return assertMerchantAccess(merchantId, user, permissions, options);
}

async function tryMerchantAccess(
  merchantId: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean },
) {
  try {
    const access = await assertMerchantAccess(merchantId, user, permissions, options);
    return access;
  } catch {
    return null;
  }
}

export async function getProvider(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.serviceProviders.findFirst({
    where: and(eq(serviceProviders.id, id), isNull(serviceProviders.deletedAt)),
  });
  if (!row) throw ApiError.notFound('Penyedia jasa tidak ditemukan');
  const access = await assertServiceAccess(row.merchantId, user, permissions, options);
  return { provider: row, ...access };
}

export async function getListing(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.serviceListings.findFirst({
    where: and(eq(serviceListings.id, id), isNull(serviceListings.deletedAt)),
  });
  if (!row) throw ApiError.notFound('Listing jasa tidak ditemukan');
  const access = await assertServiceAccess(row.merchantId, user, permissions, options);
  return { listing: row, ...access };
}

export async function getPackage(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.servicePackages.findFirst({
    where: eq(servicePackages.id, id),
  });
  if (!row) throw ApiError.notFound('Paket layanan tidak ditemukan');
  const listing = await db.query.serviceListings.findFirst({
    where: eq(serviceListings.id, row.listingId),
  });
  if (!listing) throw ApiError.notFound('Paket layanan tidak ditemukan');
  const access = await assertServiceAccess(listing.merchantId, user, permissions, options);
  return { package: row, listing, ...access };
}

export async function getRequest(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.serviceRequests.findFirst({
    where: eq(serviceRequests.id, id),
  });
  if (!row) throw ApiError.notFound('Permintaan jasa tidak ditemukan');
  if (isPlatformAdmin(permissions)) {
    return { request: row, role: 'admin' as const, merchantId: row.merchantId };
  }

  const buyer = await tryMerchantAccess(row.merchantId, user, permissions, options);
  if (buyer) return { request: row, ...buyer, side: 'buyer' as const };

  const provider = await db.query.serviceProviders.findFirst({
    where: eq(serviceProviders.id, row.providerId),
  });
  if (provider) {
    const seller = await tryMerchantAccess(
      provider.merchantId,
      user,
      permissions,
      options,
    );
    if (seller) return { request: row, ...seller, side: 'provider' as const };
  }
  throw ApiError.notFound('Permintaan jasa tidak ditemukan');
}

export async function getQuote(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.serviceQuotes.findFirst({
    where: eq(serviceQuotes.id, id),
  });
  if (!row) throw ApiError.notFound('Penawaran tidak ditemukan');
  const access = await getRequest(row.requestId, user, permissions, options);
  return { quote: row, ...access };
}

export async function getContract(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.serviceContracts.findFirst({
    where: eq(serviceContracts.id, id),
  });
  if (!row) throw ApiError.notFound('Kontrak jasa tidak ditemukan');
  if (isPlatformAdmin(permissions)) {
    return { contract: row, role: 'admin' as const, merchantId: row.merchantId };
  }
  const buyer = await tryMerchantAccess(row.merchantId, user, permissions, options);
  if (buyer) return { contract: row, ...buyer, side: 'buyer' as const };

  const provider = await db.query.serviceProviders.findFirst({
    where: eq(serviceProviders.id, row.providerId),
  });
  if (provider) {
    const seller = await tryMerchantAccess(
      provider.merchantId,
      user,
      permissions,
      options,
    );
    if (seller) return { contract: row, ...seller, side: 'provider' as const };
  }
  throw ApiError.notFound('Kontrak jasa tidak ditemukan');
}

export async function getReview(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.serviceReviews.findFirst({
    where: eq(serviceReviews.id, id),
  });
  if (!row) throw ApiError.notFound('Ulasan tidak ditemukan');
  if (isPlatformAdmin(permissions)) {
    return { review: row, role: 'admin' as const, merchantId: row.merchantId };
  }
  const buyer = await tryMerchantAccess(row.merchantId, user, permissions, options);
  if (buyer) return { review: row, ...buyer, side: 'buyer' as const };

  const provider = await db.query.serviceProviders.findFirst({
    where: eq(serviceProviders.id, row.providerId),
  });
  if (provider) {
    const seller = await tryMerchantAccess(
      provider.merchantId,
      user,
      permissions,
      options,
    );
    if (seller) return { review: row, ...seller, side: 'provider' as const };
  }
  throw ApiError.notFound('Ulasan tidak ditemukan');
}
