import { and, eq, inArray, isNull, type SQL } from 'drizzle-orm';
import { z } from 'zod';
import { db } from '../../db';
import {
  deliveryIncidents,
  deliveryShipments,
  deliveryTrackingEvents,
  deliveryZones,
  driverShifts,
  driverVehicles,
  drivers,
  logisticsProviders,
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

export const dateOnlySchema = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, 'Gunakan format YYYY-MM-DD');

/** Filter data logistik sesuai merchant yang boleh diakses user. */
export function logisticsScopeCondition(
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

export function assertLogisticsAccess(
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
  const access = await assertLogisticsAccess(record.merchantId, user, permissions, options);
  return { record, ...access };
}

export async function getProvider(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.logisticsProviders.findFirst({
    where: and(eq(logisticsProviders.id, id), isNull(logisticsProviders.deletedAt)),
  });
  const result = await accessRecord(row, 'Penyedia logistik', user, permissions, options);
  return { provider: result.record, ...result };
}

export async function getZone(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.deliveryZones.findFirst({
    where: and(eq(deliveryZones.id, id), isNull(deliveryZones.deletedAt)),
  });
  const result = await accessRecord(row, 'Zona pengiriman', user, permissions, options);
  return { zone: result.record, ...result };
}

export async function getDriver(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.drivers.findFirst({
    where: and(eq(drivers.id, id), isNull(drivers.deletedAt)),
  });
  const result = await accessRecord(row, 'Pengemudi', user, permissions, options);
  return { driver: result.record, ...result };
}

export async function getVehicle(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.driverVehicles.findFirst({
    where: and(eq(driverVehicles.id, id), isNull(driverVehicles.deletedAt)),
  });
  const result = await accessRecord(row, 'Kendaraan', user, permissions, options);
  return { vehicle: result.record, ...result };
}

export async function getShipment(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.deliveryShipments.findFirst({
    where: eq(deliveryShipments.id, id),
  });
  const result = await accessRecord(row, 'Pengiriman', user, permissions, options);
  return { shipment: result.record, ...result };
}

export async function getShift(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.driverShifts.findFirst({
    where: eq(driverShifts.id, id),
  });
  const result = await accessRecord(row, 'Shift pengemudi', user, permissions, options);
  return { shift: result.record, ...result };
}

export async function getIncident(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  const row = await db.query.deliveryIncidents.findFirst({
    where: eq(deliveryIncidents.id, id),
  });
  const result = await accessRecord(row, 'Insiden pengiriman', user, permissions, options);
  return { incident: result.record, ...result };
}

/** Catat event pelacakan sekaligus (dipakai saat perubahan status pengiriman). */
export async function recordTrackingEvent(input: {
  shipmentId: string;
  eventType?: 'status_update' | 'location_update' | 'note' | 'exception' | 'proof_of_delivery';
  status?: string | null;
  location?: string | null;
  description?: string | null;
  recordedBy?: string | null;
  occurredAt?: Date | null;
}) {
  await db.insert(deliveryTrackingEvents).values({
    shipmentId: input.shipmentId,
    eventType: input.eventType ?? 'status_update',
    status: (input.status ?? null) as never,
    location: input.location ?? null,
    description: input.description ?? null,
    recordedBy: input.recordedBy ?? null,
    occurredAt: input.occurredAt ?? new Date(),
  });
}
