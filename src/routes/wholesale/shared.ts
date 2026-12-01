import { and, eq, inArray, isNull, type SQL } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../../db';
import {
  merchants,
  supplierContacts,
  supplierDocuments,
  supplierPriceListItems,
  supplierPriceLists,
  supplierProducts,
  suppliers,
  wholesaleCustomers,
  wholesaleOrderItems,
  wholesaleOrders,
  wholesaleTiers,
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

export const dateOnlySchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Gunakan format YYYY-MM-DD');

export const percentageSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine(
    (value) =>
      value.trim() !== '' && !Number.isNaN(Number(value)) && Number(value) >= 0 && Number(value) <= 100,
    'Persentase harus antara 0 dan 100',
  );

export function wholesaleScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;

  const merchantCondition = merchantScopeCondition(user, permissions);
  return inArray(
    merchants.id,
    db
      .select({ id: merchants.id })
      .from(merchants)
      .where(and(merchantCondition, isNull(merchants.deletedAt))),
  );
}

export function assertWholesaleAccess(
  merchantId: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  return assertMerchantAccess(merchantId, user, permissions, options);
}

async function accessRecord<T extends { merchantId: string }>(
  record: T | undefined,
  label: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  if (!record) throw ApiError.notFound(`${label} tidak ditemukan`);
  const access = await assertWholesaleAccess(record.merchantId, user, permissions, options);
  return { record, ...access };
}

export async function getSupplier(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.suppliers.findFirst({
    where: and(eq(suppliers.id, id), isNull(suppliers.deletedAt)),
  });
  const result = await accessRecord(row, 'Supplier', user, permissions, options);
  return { supplier: result.record, ...result };
}

export async function getSupplierContact(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.supplierContacts.findFirst({
    where: eq(supplierContacts.id, id),
  });
  const result = await accessRecord(row, 'Kontak supplier', user, permissions, options);
  return { contact: result.record, ...result };
}

export async function getSupplierDocument(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.supplierDocuments.findFirst({
    where: eq(supplierDocuments.id, id),
  });
  const result = await accessRecord(row, 'Dokumen supplier', user, permissions, options);
  return { document: result.record, ...result };
}

export async function getSupplierProduct(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.supplierProducts.findFirst({
    where: and(eq(supplierProducts.id, id), isNull(supplierProducts.deletedAt)),
  });
  const result = await accessRecord(row, 'Produk supplier', user, permissions, options);
  return { supplierProduct: result.record, ...result };
}

export async function getPriceList(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.supplierPriceLists.findFirst({
    where: eq(supplierPriceLists.id, id),
  });
  const result = await accessRecord(row, 'Price list', user, permissions, options);
  return { priceList: result.record, ...result };
}

export async function getPriceListItem(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.supplierPriceListItems.findFirst({
    where: eq(supplierPriceListItems.id, id),
  });
  if (!row) throw ApiError.notFound('Item price list tidak ditemukan');
  const priceList = await db.query.supplierPriceLists.findFirst({
    where: eq(supplierPriceLists.id, row.priceListId),
  });
  if (!priceList) throw ApiError.notFound('Item price list tidak ditemukan');
  const access = await assertWholesaleAccess(
    priceList.merchantId,
    user,
    permissions,
    options,
  );
  return { item: row, priceList, ...access };
}

export async function getTier(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.wholesaleTiers.findFirst({
    where: eq(wholesaleTiers.id, id),
  });
  const result = await accessRecord(row, 'Tier grosir', user, permissions, options);
  return { tier: result.record, ...result };
}

export async function getCustomer(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.wholesaleCustomers.findFirst({
    where: and(eq(wholesaleCustomers.id, id), isNull(wholesaleCustomers.deletedAt)),
  });
  const result = await accessRecord(row, 'Pelanggan grosir', user, permissions, options);
  return { customer: result.record, ...result };
}

export async function getOrder(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.wholesaleOrders.findFirst({
    where: eq(wholesaleOrders.id, id),
  });
  const result = await accessRecord(row, 'Pesanan grosir', user, permissions, options);
  return { order: result.record, ...result };
}

export function lineTotal(
  quantity: string | number,
  unitPrice: string | number,
  discountPercent: string | number = 0,
) {
  const gross = Number(quantity) * Number(unitPrice);
  const discount = gross * (Number(discountPercent) / 100);
  return (gross - discount).toFixed(2);
}

/** Hitung ulang subtotal, diskon, dan grand total pesanan dari item. */
export async function recalcOrderTotals(orderId: string) {
  const [order] = await db
    .select({
      taxTotal: wholesaleOrders.taxTotal,
      shippingTotal: wholesaleOrders.shippingTotal,
    })
    .from(wholesaleOrders)
    .where(eq(wholesaleOrders.id, orderId))
    .limit(1);
  if (!order) return;

  const items = await db
    .select({
      quantity: wholesaleOrderItems.quantity,
      unitPrice: wholesaleOrderItems.unitPrice,
      discountPercent: wholesaleOrderItems.discountPercent,
    })
    .from(wholesaleOrderItems)
    .where(eq(wholesaleOrderItems.orderId, orderId));

  let subtotal = 0;
  let discountTotal = 0;
  for (const item of items) {
    const gross = Number(item.quantity) * Number(item.unitPrice);
    subtotal += gross;
    discountTotal += gross * (Number(item.discountPercent) / 100);
  }
  const grandTotal =
    subtotal - discountTotal + Number(order.taxTotal) + Number(order.shippingTotal);

  await db
    .update(wholesaleOrders)
    .set({
      subtotal: subtotal.toFixed(2),
      discountTotal: discountTotal.toFixed(2),
      grandTotal: Math.max(grandTotal, 0).toFixed(2),
    })
    .where(eq(wholesaleOrders.id, orderId));
}

export async function assertSameMerchant(
  merchantId: string,
  entity: { merchantId: string },
  label: string,
) {
  if (entity.merchantId !== merchantId) {
    throw ApiError.badRequest(`${label} tidak berasal dari merchant yang sama`);
  }
}
