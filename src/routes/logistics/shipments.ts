import { and, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  deliveryIncidents,
  deliveryShipments,
  deliveryTrackingEvents,
  deliveryZones,
  driverVehicles,
  drivers,
  logisticsProviders,
  merchants,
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
  assertLogisticsAccess,
  getDriver,
  getIncident,
  getProvider,
  getShipment,
  getVehicle,
  getZone,
  logisticsScopeCondition,
  numericSchema,
  recordTrackingEvent,
} from './shared';

const shipmentStatusSchema = z.enum([
  'pending',
  'assigned',
  'picked_up',
  'in_transit',
  'out_for_delivery',
  'delivered',
  'failed',
  'returned',
  'cancelled',
]);
const shipmentPrioritySchema = z.enum(['low', 'normal', 'high', 'urgent']);
const trackingEventTypeSchema = z.enum([
  'status_update',
  'location_update',
  'note',
  'exception',
  'proof_of_delivery',
]);
const incidentTypeSchema = z.enum([
  'late_delivery',
  'damaged',
  'lost',
  'failed_delivery',
  'accident',
  'other',
]);
const incidentSeveritySchema = z.enum(['low', 'medium', 'high', 'critical']);
const incidentStatusSchema = z.enum(['open', 'investigating', 'resolved', 'closed']);
const coordinateSchema = z
  .union([z.string(), z.number()])
  .transform((value) => String(value))
  .refine((value) => value.trim() !== '' && !Number.isNaN(Number(value)), 'Koordinat tidak valid');

const shipmentListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  driverId: z.uuid().optional(),
  status: shipmentStatusSchema.optional(),
  priority: shipmentPrioritySchema.optional(),
});

const shipmentCreateSchema = z.object({
  merchantId: z.uuid(),
  orderId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  zoneId: z.uuid().optional(),
  driverId: z.uuid().optional(),
  vehicleId: z.uuid().optional(),
  trackingNumber: z.string().trim().min(4).max(64).optional(),
  priority: shipmentPrioritySchema.default('normal'),
  recipientName: z.string().trim().min(2).max(255),
  recipientPhone: z.string().trim().max(32).optional(),
  recipientEmail: z.email().max(255).optional(),
  deliveryAddress: z.string().trim().min(4).max(2000),
  city: z.string().trim().max(120).optional(),
  province: z.string().trim().max(120).optional(),
  postalCode: z.string().trim().max(20).optional(),
  packageCount: z.coerce.number().int().min(1).max(10000).default(1),
  weightKg: numericSchema.optional(),
  volumeM3: numericSchema.optional(),
  shippingFee: numericSchema.default('0'),
  codAmount: numericSchema.default('0'),
  scheduledPickupAt: z.coerce.date().optional(),
  scheduledDeliveryAt: z.coerce.date().optional(),
  notes: z.string().trim().max(2000).optional(),
});
const shipmentUpdateSchema = shipmentCreateSchema.omit({ merchantId: true }).partial();

const assignSchema = z.object({
  driverId: z.uuid(),
  vehicleId: z.uuid().optional(),
  note: z.string().trim().max(2000).optional(),
});

const statusSchema = z.object({
  status: shipmentStatusSchema,
  location: z.string().trim().max(255).optional(),
  description: z.string().trim().max(2000).optional(),
  occurredAt: z.coerce.date().optional(),
});

const trackingListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(100),
  shipmentId: z.uuid().optional(),
  eventType: trackingEventTypeSchema.optional(),
});

const trackingCreateSchema = z.object({
  shipmentId: z.uuid(),
  eventType: trackingEventTypeSchema.default('status_update'),
  status: shipmentStatusSchema.optional(),
  location: z.string().trim().max(255).optional(),
  latitude: coordinateSchema.optional(),
  longitude: coordinateSchema.optional(),
  description: z.string().trim().max(2000).optional(),
  occurredAt: z.coerce.date().optional(),
});

const incidentListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  shipmentId: z.uuid().optional(),
  status: incidentStatusSchema.optional(),
  severity: incidentSeveritySchema.optional(),
  type: incidentTypeSchema.optional(),
});

const incidentCreateSchema = z.object({
  merchantId: z.uuid(),
  shipmentId: z.uuid().optional(),
  driverId: z.uuid().optional(),
  type: incidentTypeSchema.default('other'),
  severity: incidentSeveritySchema.default('medium'),
  status: incidentStatusSchema.default('open'),
  title: z.string().trim().min(2).max(255),
  description: z.string().trim().max(4000).optional(),
  assignedTo: z.uuid().optional(),
});
const incidentUpdateSchema = incidentCreateSchema.omit({ merchantId: true }).partial();

const resolveSchema = z.object({
  status: z.enum(['resolved', 'closed']).default('resolved'),
  resolution: z.string().trim().max(4000).optional(),
});

const ALLOWED_TRANSITIONS: Record<string, string[]> = {
  pending: ['assigned', 'cancelled'],
  assigned: ['picked_up', 'cancelled'],
  picked_up: ['in_transit', 'failed', 'cancelled'],
  in_transit: ['out_for_delivery', 'failed', 'returned', 'cancelled'],
  out_for_delivery: ['delivered', 'failed', 'returned'],
  failed: ['returned', 'cancelled'],
  delivered: [],
  returned: [],
  cancelled: [],
};

function assertTransition(from: string, to: string) {
  const allowed = ALLOWED_TRANSITIONS[from] ?? [];
  if (!allowed.includes(to)) {
    throw ApiError.conflict(`Status tidak dapat diubah dari ${from} ke ${to}`);
  }
}

async function assertSameMerchant(
  merchantId: string,
  entity: { merchantId: string },
  label: string,
) {
  if (entity.merchantId !== merchantId) {
    throw ApiError.badRequest(`${label} tidak berasal dari merchant yang sama`);
  }
}

export const logisticsShipmentRoutes = new Hono<AppEnv>();

/* ------------------------------ Shipments ----------------------------- */

logisticsShipmentRoutes.get(
  '/shipments',
  requirePermission('logistics:read'),
  validate('query', shipmentListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(deliveryShipments.merchantId, query.merchantId));
    if (query.providerId) conditions.push(eq(deliveryShipments.providerId, query.providerId));
    if (query.driverId) conditions.push(eq(deliveryShipments.driverId, query.driverId));
    if (query.status) conditions.push(eq(deliveryShipments.status, query.status));
    if (query.priority) conditions.push(eq(deliveryShipments.priority, query.priority));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(deliveryShipments.trackingNumber, term),
          ilike(deliveryShipments.recipientName, term),
          ilike(deliveryShipments.recipientPhone, term),
          ilike(deliveryShipments.deliveryAddress, term),
          ilike(deliveryShipments.city, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: deliveryShipments.id,
          merchantId: deliveryShipments.merchantId,
          merchantName: merchants.businessName,
          orderId: deliveryShipments.orderId,
          providerId: deliveryShipments.providerId,
          providerName: logisticsProviders.name,
          zoneId: deliveryShipments.zoneId,
          zoneName: deliveryZones.name,
          driverId: deliveryShipments.driverId,
          driverName: drivers.name,
          vehicleId: deliveryShipments.vehicleId,
          plateNumber: driverVehicles.plateNumber,
          trackingNumber: deliveryShipments.trackingNumber,
          status: deliveryShipments.status,
          priority: deliveryShipments.priority,
          recipientName: deliveryShipments.recipientName,
          recipientPhone: deliveryShipments.recipientPhone,
          deliveryAddress: deliveryShipments.deliveryAddress,
          city: deliveryShipments.city,
          province: deliveryShipments.province,
          postalCode: deliveryShipments.postalCode,
          packageCount: deliveryShipments.packageCount,
          weightKg: deliveryShipments.weightKg,
          shippingFee: deliveryShipments.shippingFee,
          codAmount: deliveryShipments.codAmount,
          scheduledDeliveryAt: deliveryShipments.scheduledDeliveryAt,
          deliveredAt: deliveryShipments.deliveredAt,
          createdAt: deliveryShipments.createdAt,
        })
        .from(deliveryShipments)
        .innerJoin(merchants, eq(merchants.id, deliveryShipments.merchantId))
        .leftJoin(
          logisticsProviders,
          eq(logisticsProviders.id, deliveryShipments.providerId),
        )
        .leftJoin(deliveryZones, eq(deliveryZones.id, deliveryShipments.zoneId))
        .leftJoin(drivers, eq(drivers.id, deliveryShipments.driverId))
        .leftJoin(driverVehicles, eq(driverVehicles.id, deliveryShipments.vehicleId))
        .where(where)
        .orderBy(desc(deliveryShipments.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(deliveryShipments)
        .innerJoin(merchants, eq(merchants.id, deliveryShipments.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsShipmentRoutes.post(
  '/shipments',
  requirePermission('logistics:write'),
  validate('json', shipmentCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });

    if (body.providerId) {
      const { provider } = await getProvider(body.providerId, user, permissions);
      await assertSameMerchant(body.merchantId, provider, 'Penyedia logistik');
    }
    if (body.zoneId) {
      const { zone } = await getZone(body.zoneId, user, permissions);
      await assertSameMerchant(body.merchantId, zone, 'Zona pengiriman');
    }
    if (body.driverId) {
      const { driver } = await getDriver(body.driverId, user, permissions);
      await assertSameMerchant(body.merchantId, driver, 'Pengemudi');
    }
    if (body.vehicleId) {
      const { vehicle } = await getVehicle(body.vehicleId, user, permissions);
      await assertSameMerchant(body.merchantId, vehicle, 'Kendaraan');
    }

    const trackingNumber = body.trackingNumber ?? generateCode('SHP');
    const [existing] = await db
      .select({ id: deliveryShipments.id })
      .from(deliveryShipments)
      .where(eq(deliveryShipments.trackingNumber, trackingNumber))
      .limit(1);
    if (existing) throw ApiError.conflict('Nomor resi sudah digunakan');

    const [created] = await db
      .insert(deliveryShipments)
      .values({
        merchantId: body.merchantId,
        orderId: body.orderId ?? null,
        providerId: body.providerId ?? null,
        zoneId: body.zoneId ?? null,
        driverId: body.driverId ?? null,
        vehicleId: body.vehicleId ?? null,
        trackingNumber,
        status: body.driverId ? 'assigned' : 'pending',
        priority: body.priority,
        recipientName: body.recipientName,
        recipientPhone: body.recipientPhone ?? null,
        recipientEmail: body.recipientEmail ?? null,
        deliveryAddress: body.deliveryAddress,
        city: body.city ?? null,
        province: body.province ?? null,
        postalCode: body.postalCode ?? null,
        packageCount: body.packageCount,
        weightKg: body.weightKg ?? null,
        volumeM3: body.volumeM3 ?? null,
        shippingFee: body.shippingFee,
        codAmount: body.codAmount,
        scheduledPickupAt: body.scheduledPickupAt ?? null,
        scheduledDeliveryAt: body.scheduledDeliveryAt ?? null,
        notes: body.notes ?? null,
        createdBy: user.id,
      })
      .returning();

    await recordTrackingEvent({
      shipmentId: created!.id,
      eventType: 'status_update',
      status: created!.status,
      description: 'Pengiriman dibuat',
      recordedBy: user.id,
    });

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shipment.create',
      entityType: 'delivery_shipment',
      entityId: created!.id,
      newValues: {
        trackingNumber: created!.trackingNumber,
        recipientName: created!.recipientName,
        status: created!.status,
      },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsShipmentRoutes.get(
  '/shipments/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { shipment } = await getShipment(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    const tracking = await db
      .select()
      .from(deliveryTrackingEvents)
      .where(eq(deliveryTrackingEvents.shipmentId, shipment.id))
      .orderBy(desc(deliveryTrackingEvents.occurredAt))
      .limit(100);
    return ok(c, { ...shipment, tracking });
  },
);

logisticsShipmentRoutes.patch(
  '/shipments/:id',
  requirePermission('logistics:write'),
  validate('json', shipmentUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { shipment } = await getShipment(c.req.param('id'), user, permissions, {
      manage: true,
    });

    if (body.providerId) {
      const { provider } = await getProvider(body.providerId, user, permissions);
      await assertSameMerchant(shipment.merchantId, provider, 'Penyedia logistik');
    }
    if (body.zoneId) {
      const { zone } = await getZone(body.zoneId, user, permissions);
      await assertSameMerchant(shipment.merchantId, zone, 'Zona pengiriman');
    }
    if (body.driverId) {
      const { driver } = await getDriver(body.driverId, user, permissions);
      await assertSameMerchant(shipment.merchantId, driver, 'Pengemudi');
    }
    if (body.vehicleId) {
      const { vehicle } = await getVehicle(body.vehicleId, user, permissions);
      await assertSameMerchant(shipment.merchantId, vehicle, 'Kendaraan');
    }
    if (body.trackingNumber && body.trackingNumber !== shipment.trackingNumber) {
      const [existing] = await db
        .select({ id: deliveryShipments.id })
        .from(deliveryShipments)
        .where(eq(deliveryShipments.trackingNumber, body.trackingNumber))
        .limit(1);
      if (existing) throw ApiError.conflict('Nomor resi sudah digunakan');
    }

    const [updated] = await db
      .update(deliveryShipments)
      .set(body)
      .where(eq(deliveryShipments.id, shipment.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shipment.update',
      entityType: 'delivery_shipment',
      entityId: shipment.id,
      oldValues: { status: shipment.status, driverId: shipment.driverId },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsShipmentRoutes.post(
  '/shipments/:id/assign',
  requirePermission('logistics:write'),
  validate('json', assignSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { shipment } = await getShipment(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (shipment.status !== 'pending' && shipment.status !== 'assigned') {
      throw ApiError.conflict('Pengemudi hanya dapat ditugaskan pada pengiriman pending');
    }
    const { driver } = await getDriver(body.driverId, user, permissions);
    await assertSameMerchant(shipment.merchantId, driver, 'Pengemudi');
    if (body.vehicleId) {
      const { vehicle } = await getVehicle(body.vehicleId, user, permissions);
      await assertSameMerchant(shipment.merchantId, vehicle, 'Kendaraan');
    }

    const [updated] = await db
      .update(deliveryShipments)
      .set({
        driverId: body.driverId,
        vehicleId: body.vehicleId ?? shipment.vehicleId,
        status: 'assigned',
      })
      .where(eq(deliveryShipments.id, shipment.id))
      .returning();

    await db
      .update(drivers)
      .set({ availability: 'on_delivery' })
      .where(eq(drivers.id, body.driverId));

    await recordTrackingEvent({
      shipmentId: shipment.id,
      eventType: 'status_update',
      status: 'assigned',
      description: body.note ?? `Ditugaskan ke pengemudi ${driver.name}`,
      recordedBy: user.id,
    });

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shipment.assign',
      entityType: 'delivery_shipment',
      entityId: shipment.id,
      oldValues: { driverId: shipment.driverId, status: shipment.status },
      newValues: { driverId: body.driverId, vehicleId: body.vehicleId ?? null },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsShipmentRoutes.post(
  '/shipments/:id/status',
  requirePermission('logistics:write'),
  validate('json', statusSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { shipment } = await getShipment(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (shipment.status === body.status) {
      throw ApiError.conflict('Status pengiriman sudah sama');
    }
    assertTransition(shipment.status, body.status);

    const now = body.occurredAt ?? new Date();
    const [updated] = await db
      .update(deliveryShipments)
      .set({
        status: body.status,
        pickedUpAt: body.status === 'picked_up' ? now : shipment.pickedUpAt,
        deliveredAt: body.status === 'delivered' ? now : shipment.deliveredAt,
      })
      .where(eq(deliveryShipments.id, shipment.id))
      .returning();

    if (shipment.driverId) {
      const finished = ['delivered', 'failed', 'returned', 'cancelled'].includes(body.status);
      await db
        .update(drivers)
        .set({ availability: finished ? 'available' : 'on_delivery' })
        .where(eq(drivers.id, shipment.driverId));
      if (body.status === 'delivered') {
        const [driver] = await db
          .select({ totalDeliveries: drivers.totalDeliveries })
          .from(drivers)
          .where(eq(drivers.id, shipment.driverId))
          .limit(1);
        await db
          .update(drivers)
          .set({ totalDeliveries: (driver?.totalDeliveries ?? 0) + 1 })
          .where(eq(drivers.id, shipment.driverId));
      }
    }

    await recordTrackingEvent({
      shipmentId: shipment.id,
      eventType: 'status_update',
      status: body.status,
      location: body.location ?? null,
      description: body.description ?? null,
      recordedBy: user.id,
      occurredAt: now,
    });

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shipment.status',
      entityType: 'delivery_shipment',
      entityId: shipment.id,
      oldValues: { status: shipment.status },
      newValues: { status: body.status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsShipmentRoutes.post(
  '/shipments/:id/cancel',
  requirePermission('logistics:write'),
  validate(
    'json',
    z.object({ reason: z.string().trim().max(2000).optional() }).default({}),
  ),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { shipment } = await getShipment(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (['delivered', 'returned', 'cancelled'].includes(shipment.status)) {
      throw ApiError.conflict('Pengiriman tidak dapat dibatalkan pada status ini');
    }

    const [updated] = await db
      .update(deliveryShipments)
      .set({ status: 'cancelled' })
      .where(eq(deliveryShipments.id, shipment.id))
      .returning();

    if (shipment.driverId) {
      await db
        .update(drivers)
        .set({ availability: 'available' })
        .where(eq(drivers.id, shipment.driverId));
    }

    await recordTrackingEvent({
      shipmentId: shipment.id,
      eventType: 'exception',
      status: 'cancelled',
      description: body.reason ?? 'Pengiriman dibatalkan',
      recordedBy: user.id,
    });

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shipment.cancel',
      entityType: 'delivery_shipment',
      entityId: shipment.id,
      oldValues: { status: shipment.status },
      newValues: { status: 'cancelled', reason: body.reason ?? null },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------- Tracking ----------------------------- */

logisticsShipmentRoutes.get(
  '/tracking-events',
  requirePermission('logistics:read'),
  validate('query', trackingListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.shipmentId) conditions.push(eq(deliveryTrackingEvents.shipmentId, query.shipmentId));
    if (query.eventType) conditions.push(eq(deliveryTrackingEvents.eventType, query.eventType));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: deliveryTrackingEvents.id,
          shipmentId: deliveryTrackingEvents.shipmentId,
          trackingNumber: deliveryShipments.trackingNumber,
          recipientName: deliveryShipments.recipientName,
          eventType: deliveryTrackingEvents.eventType,
          status: deliveryTrackingEvents.status,
          location: deliveryTrackingEvents.location,
          description: deliveryTrackingEvents.description,
          occurredAt: deliveryTrackingEvents.occurredAt,
          createdAt: deliveryTrackingEvents.createdAt,
        })
        .from(deliveryTrackingEvents)
        .innerJoin(
          deliveryShipments,
          eq(deliveryShipments.id, deliveryTrackingEvents.shipmentId),
        )
        .innerJoin(merchants, eq(merchants.id, deliveryShipments.merchantId))
        .where(where)
        .orderBy(desc(deliveryTrackingEvents.occurredAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(deliveryTrackingEvents)
        .innerJoin(
          deliveryShipments,
          eq(deliveryShipments.id, deliveryTrackingEvents.shipmentId),
        )
        .innerJoin(merchants, eq(merchants.id, deliveryShipments.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsShipmentRoutes.post(
  '/tracking-events',
  requirePermission('logistics:write'),
  validate('json', trackingCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { shipment } = await getShipment(body.shipmentId, user, permissions, {
      manage: true,
    });

    if (body.status && body.status !== shipment.status) {
      assertTransition(shipment.status, body.status);
      await db
        .update(deliveryShipments)
        .set({
          status: body.status,
          pickedUpAt:
            body.status === 'picked_up' ? body.occurredAt ?? new Date() : shipment.pickedUpAt,
          deliveredAt:
            body.status === 'delivered'
              ? body.occurredAt ?? new Date()
              : shipment.deliveredAt,
        })
        .where(eq(deliveryShipments.id, shipment.id));
    }

    const [created] = await db
      .insert(deliveryTrackingEvents)
      .values({
        shipmentId: shipment.id,
        eventType: body.eventType,
        status: body.status ?? null,
        location: body.location ?? null,
        latitude: body.latitude ?? null,
        longitude: body.longitude ?? null,
        description: body.description ?? null,
        occurredAt: body.occurredAt ?? new Date(),
        recordedBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.tracking.create',
      entityType: 'delivery_tracking_event',
      entityId: created!.id,
      newValues: { shipmentId: shipment.id, eventType: created!.eventType },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

/* ------------------------------- Incidents ---------------------------- */

logisticsShipmentRoutes.get(
  '/incidents',
  requirePermission('logistics:read'),
  validate('query', incidentListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(deliveryIncidents.merchantId, query.merchantId));
    if (query.shipmentId) conditions.push(eq(deliveryIncidents.shipmentId, query.shipmentId));
    if (query.status) conditions.push(eq(deliveryIncidents.status, query.status));
    if (query.severity) conditions.push(eq(deliveryIncidents.severity, query.severity));
    if (query.type) conditions.push(eq(deliveryIncidents.type, query.type));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(deliveryIncidents.incidentNumber, term),
          ilike(deliveryIncidents.title, term),
          ilike(deliveryIncidents.description, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: deliveryIncidents.id,
          merchantId: deliveryIncidents.merchantId,
          merchantName: merchants.businessName,
          shipmentId: deliveryIncidents.shipmentId,
          trackingNumber: deliveryShipments.trackingNumber,
          driverId: deliveryIncidents.driverId,
          driverName: drivers.name,
          incidentNumber: deliveryIncidents.incidentNumber,
          type: deliveryIncidents.type,
          severity: deliveryIncidents.severity,
          status: deliveryIncidents.status,
          title: deliveryIncidents.title,
          description: deliveryIncidents.description,
          reportedAt: deliveryIncidents.reportedAt,
          resolvedAt: deliveryIncidents.resolvedAt,
          resolution: deliveryIncidents.resolution,
        })
        .from(deliveryIncidents)
        .innerJoin(merchants, eq(merchants.id, deliveryIncidents.merchantId))
        .leftJoin(deliveryShipments, eq(deliveryShipments.id, deliveryIncidents.shipmentId))
        .leftJoin(drivers, eq(drivers.id, deliveryIncidents.driverId))
        .where(where)
        .orderBy(desc(deliveryIncidents.reportedAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(deliveryIncidents)
        .innerJoin(merchants, eq(merchants.id, deliveryIncidents.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsShipmentRoutes.post(
  '/incidents',
  requirePermission('logistics:write'),
  validate('json', incidentCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });

    if (body.shipmentId) {
      const { shipment } = await getShipment(body.shipmentId, user, permissions);
      await assertSameMerchant(body.merchantId, shipment, 'Pengiriman');
    }
    if (body.driverId) {
      const { driver } = await getDriver(body.driverId, user, permissions);
      await assertSameMerchant(body.merchantId, driver, 'Pengemudi');
    }

    const [created] = await db
      .insert(deliveryIncidents)
      .values({
        merchantId: body.merchantId,
        shipmentId: body.shipmentId ?? null,
        driverId: body.driverId ?? null,
        incidentNumber: generateCode('INC'),
        type: body.type,
        severity: body.severity,
        status: body.status,
        title: body.title,
        description: body.description ?? null,
        assignedTo: body.assignedTo ?? null,
        reportedBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.incident.create',
      entityType: 'delivery_incident',
      entityId: created!.id,
      newValues: { incidentNumber: created!.incidentNumber, title: created!.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsShipmentRoutes.get(
  '/incidents/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { incident } = await getIncident(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, incident);
  },
);

logisticsShipmentRoutes.patch(
  '/incidents/:id',
  requirePermission('logistics:write'),
  validate('json', incidentUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { incident } = await getIncident(c.req.param('id'), user, permissions, {
      manage: true,
    });

    if (body.shipmentId) {
      const { shipment } = await getShipment(body.shipmentId, user, permissions);
      await assertSameMerchant(incident.merchantId, shipment, 'Pengiriman');
    }
    if (body.driverId) {
      const { driver } = await getDriver(body.driverId, user, permissions);
      await assertSameMerchant(incident.merchantId, driver, 'Pengemudi');
    }

    const [updated] = await db
      .update(deliveryIncidents)
      .set(body)
      .where(eq(deliveryIncidents.id, incident.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.incident.update',
      entityType: 'delivery_incident',
      entityId: incident.id,
      oldValues: { status: incident.status, severity: incident.severity },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsShipmentRoutes.post(
  '/incidents/:id/resolve',
  requirePermission('logistics:write'),
  validate('json', resolveSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { incident } = await getIncident(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (incident.status === 'resolved' || incident.status === 'closed') {
      throw ApiError.conflict('Insiden sudah diselesaikan');
    }

    const [updated] = await db
      .update(deliveryIncidents)
      .set({
        status: body.status,
        resolution: body.resolution ?? incident.resolution,
        resolvedAt: new Date(),
      })
      .where(eq(deliveryIncidents.id, incident.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.incident.resolve',
      entityType: 'delivery_incident',
      entityId: incident.id,
      oldValues: { status: incident.status },
      newValues: { status: body.status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsShipmentRoutes.delete(
  '/incidents/:id',
  requirePermission('logistics:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { incident } = await getIncident(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db.delete(deliveryIncidents).where(eq(deliveryIncidents.id, incident.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.incident.delete',
      entityType: 'delivery_incident',
      entityId: incident.id,
      oldValues: { incidentNumber: incident.incidentNumber },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: incident.id, deleted: true });
  },
);
