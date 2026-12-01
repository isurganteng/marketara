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
import { orders } from './commerce';
import { merchants, users } from './core';

/**
 * MKT-09 Logistics, Delivery & Driver Management.
 *
 * Penyedia jasa logistik, zona pengiriman, pengemudi, kendaraan, pengiriman,
 * riwayat pelacakan, shift pengemudi, dan insiden pengiriman.
 */
export const logistics = pgSchema('logistics');

const createdAt = timestamp('created_at', { withTimezone: true }).defaultNow().notNull();
const updatedAt = timestamp('updated_at', { withTimezone: true })
  .defaultNow()
  .notNull()
  .$onUpdate(() => new Date());

/* ------------------------------------------------------------------ */
/* Enums                                                               */
/* ------------------------------------------------------------------ */

export const logisticsProviderTypeEnum = logistics.enum('provider_type', [
  'courier',
  'freight',
  'instant',
  'third_party',
  'internal',
]);
export const logisticsProviderStatusEnum = logistics.enum('provider_status', [
  'active',
  'inactive',
  'suspended',
]);
export const deliveryZoneStatusEnum = logistics.enum('zone_status', ['active', 'inactive']);
export const driverTypeEnum = logistics.enum('driver_type', ['internal', 'partner', 'freelance']);
export const driverStatusEnum = logistics.enum('driver_status', [
  'active',
  'inactive',
  'suspended',
]);
export const driverAvailabilityEnum = logistics.enum('driver_availability', [
  'available',
  'on_delivery',
  'break',
  'offline',
]);
export const vehicleTypeEnum = logistics.enum('vehicle_type', [
  'motorcycle',
  'car',
  'van',
  'truck',
  'bicycle',
  'other',
]);
export const vehicleStatusEnum = logistics.enum('vehicle_status', [
  'active',
  'maintenance',
  'inactive',
]);
export const shipmentStatusEnum = logistics.enum('shipment_status', [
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
export const shipmentPriorityEnum = logistics.enum('shipment_priority', [
  'low',
  'normal',
  'high',
  'urgent',
]);
export const trackingEventTypeEnum = logistics.enum('tracking_event_type', [
  'status_update',
  'location_update',
  'note',
  'exception',
  'proof_of_delivery',
]);
export const driverShiftStatusEnum = logistics.enum('driver_shift_status', ['open', 'closed']);
export const deliveryIncidentTypeEnum = logistics.enum('delivery_incident_type', [
  'late_delivery',
  'damaged',
  'lost',
  'failed_delivery',
  'accident',
  'other',
]);
export const deliveryIncidentSeverityEnum = logistics.enum('delivery_incident_severity', [
  'low',
  'medium',
  'high',
  'critical',
]);
export const deliveryIncidentStatusEnum = logistics.enum('delivery_incident_status', [
  'open',
  'investigating',
  'resolved',
  'closed',
]);

/* ------------------------------------------------------------------ */
/* Penyedia logistik                                                   */
/* ------------------------------------------------------------------ */

export const logisticsProviders = logistics.table(
  'logistics_providers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    type: logisticsProviderTypeEnum('type').default('third_party').notNull(),
    contactName: varchar('contact_name', { length: 255 }),
    contactEmail: varchar('contact_email', { length: 255 }),
    contactPhone: varchar('contact_phone', { length: 32 }),
    trackingUrl: varchar('tracking_url', { length: 512 }),
    coverageArea: varchar('coverage_area', { length: 255 }),
    status: logisticsProviderStatusEnum('status').default('active').notNull(),
    notes: text('notes'),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('logistics_providers_merchant_code_uq').on(t.merchantId, t.code),
    index('logistics_providers_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Zona pengiriman                                                     */
/* ------------------------------------------------------------------ */

export const deliveryZones = logistics.table(
  'delivery_zones',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    providerId: uuid('provider_id').references(() => logisticsProviders.id, {
      onDelete: 'set null',
    }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    city: varchar('city', { length: 120 }),
    province: varchar('province', { length: 120 }),
    postalCodes: jsonb('postal_codes').$type<string[]>().default([]).notNull(),
    baseFee: numeric('base_fee', { precision: 14, scale: 2 }).default('0').notNull(),
    perKmFee: numeric('per_km_fee', { precision: 14, scale: 2 }).default('0').notNull(),
    minEtaMinutes: integer('min_eta_minutes'),
    maxEtaMinutes: integer('max_eta_minutes'),
    codEnabled: boolean('cod_enabled').default(false).notNull(),
    status: deliveryZoneStatusEnum('status').default('active').notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('delivery_zones_merchant_code_uq').on(t.merchantId, t.code),
    index('delivery_zones_provider_idx').on(t.providerId),
    index('delivery_zones_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Pengemudi                                                           */
/* ------------------------------------------------------------------ */

export const drivers = logistics.table(
  'drivers',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'set null' }),
    code: varchar('code', { length: 64 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 32 }),
    email: varchar('email', { length: 255 }),
    licenseNumber: varchar('license_number', { length: 64 }),
    licenseExpiry: date('license_expiry'),
    type: driverTypeEnum('type').default('internal').notNull(),
    status: driverStatusEnum('status').default('active').notNull(),
    availability: driverAvailabilityEnum('availability').default('offline').notNull(),
    rating: numeric('rating', { precision: 3, scale: 2 }).default('0').notNull(),
    totalDeliveries: integer('total_deliveries').default(0).notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('drivers_merchant_code_uq').on(t.merchantId, t.code),
    index('drivers_status_idx').on(t.status),
    index('drivers_availability_idx').on(t.availability),
    index('drivers_user_idx').on(t.userId),
  ],
);

/* ------------------------------------------------------------------ */
/* Kendaraan pengemudi                                                 */
/* ------------------------------------------------------------------ */

export const driverVehicles = logistics.table(
  'driver_vehicles',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    driverId: uuid('driver_id').references(() => drivers.id, { onDelete: 'set null' }),
    plateNumber: varchar('plate_number', { length: 32 }).notNull(),
    type: vehicleTypeEnum('type').default('motorcycle').notNull(),
    brand: varchar('brand', { length: 120 }),
    model: varchar('model', { length: 120 }),
    capacityKg: numeric('capacity_kg', { precision: 10, scale: 2 }),
    capacityVolume: numeric('capacity_volume', { precision: 10, scale: 2 }),
    status: vehicleStatusEnum('status').default('active').notNull(),
    insuranceExpiry: date('insurance_expiry'),
    notes: text('notes'),
    createdAt,
    updatedAt,
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [
    uniqueIndex('driver_vehicles_merchant_plate_uq').on(t.merchantId, t.plateNumber),
    index('driver_vehicles_driver_idx').on(t.driverId),
    index('driver_vehicles_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Pengiriman                                                          */
/* ------------------------------------------------------------------ */

export const deliveryShipments = logistics.table(
  'delivery_shipments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    orderId: uuid('order_id').references(() => orders.id, { onDelete: 'set null' }),
    providerId: uuid('provider_id').references(() => logisticsProviders.id, {
      onDelete: 'set null',
    }),
    zoneId: uuid('zone_id').references(() => deliveryZones.id, { onDelete: 'set null' }),
    driverId: uuid('driver_id').references(() => drivers.id, { onDelete: 'set null' }),
    vehicleId: uuid('vehicle_id').references(() => driverVehicles.id, {
      onDelete: 'set null',
    }),
    trackingNumber: varchar('tracking_number', { length: 64 }).notNull(),
    status: shipmentStatusEnum('status').default('pending').notNull(),
    priority: shipmentPriorityEnum('priority').default('normal').notNull(),
    recipientName: varchar('recipient_name', { length: 255 }).notNull(),
    recipientPhone: varchar('recipient_phone', { length: 32 }),
    recipientEmail: varchar('recipient_email', { length: 255 }),
    deliveryAddress: text('delivery_address').notNull(),
    city: varchar('city', { length: 120 }),
    province: varchar('province', { length: 120 }),
    postalCode: varchar('postal_code', { length: 20 }),
    packageCount: integer('package_count').default(1).notNull(),
    weightKg: numeric('weight_kg', { precision: 10, scale: 2 }),
    volumeM3: numeric('volume_m3', { precision: 10, scale: 2 }),
    shippingFee: numeric('shipping_fee', { precision: 14, scale: 2 }).default('0').notNull(),
    codAmount: numeric('cod_amount', { precision: 14, scale: 2 }).default('0').notNull(),
    scheduledPickupAt: timestamp('scheduled_pickup_at', { withTimezone: true }),
    scheduledDeliveryAt: timestamp('scheduled_delivery_at', { withTimezone: true }),
    pickedUpAt: timestamp('picked_up_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
    notes: text('notes'),
    proofOfDelivery: jsonb('proof_of_delivery').$type<Record<string, unknown>>(),
    metadata: jsonb('metadata').$type<Record<string, unknown>>(),
    createdBy: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('delivery_shipments_tracking_uq').on(t.trackingNumber),
    index('delivery_shipments_merchant_idx').on(t.merchantId),
    index('delivery_shipments_status_idx').on(t.status),
    index('delivery_shipments_driver_idx').on(t.driverId),
    index('delivery_shipments_order_idx').on(t.orderId),
  ],
);

/* ------------------------------------------------------------------ */
/* Riwayat pelacakan                                                   */
/* ------------------------------------------------------------------ */

export const deliveryTrackingEvents = logistics.table(
  'delivery_tracking_events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    shipmentId: uuid('shipment_id')
      .notNull()
      .references(() => deliveryShipments.id, { onDelete: 'cascade' }),
    eventType: trackingEventTypeEnum('event_type').default('status_update').notNull(),
    status: shipmentStatusEnum('status'),
    location: varchar('location', { length: 255 }),
    latitude: numeric('latitude', { precision: 10, scale: 7 }),
    longitude: numeric('longitude', { precision: 10, scale: 7 }),
    description: text('description'),
    occurredAt: timestamp('occurred_at', { withTimezone: true }).defaultNow().notNull(),
    recordedBy: uuid('recorded_by').references(() => users.id, { onDelete: 'set null' }),
    createdAt,
  },
  (t) => [
    index('delivery_tracking_shipment_idx').on(t.shipmentId),
    index('delivery_tracking_occurred_idx').on(t.occurredAt),
  ],
);

/* ------------------------------------------------------------------ */
/* Shift pengemudi                                                     */
/* ------------------------------------------------------------------ */

export const driverShifts = logistics.table(
  'driver_shifts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    driverId: uuid('driver_id')
      .notNull()
      .references(() => drivers.id, { onDelete: 'cascade' }),
    vehicleId: uuid('vehicle_id').references(() => driverVehicles.id, {
      onDelete: 'set null',
    }),
    shiftNumber: varchar('shift_number', { length: 32 }).notNull(),
    status: driverShiftStatusEnum('status').default('open').notNull(),
    startedAt: timestamp('started_at', { withTimezone: true }).defaultNow().notNull(),
    endedAt: timestamp('ended_at', { withTimezone: true }),
    startOdometer: numeric('start_odometer', { precision: 12, scale: 2 }),
    endOdometer: numeric('end_odometer', { precision: 12, scale: 2 }),
    totalDeliveries: integer('total_deliveries').default(0).notNull(),
    totalDistanceKm: numeric('total_distance_km', { precision: 10, scale: 2 }),
    cashCollected: numeric('cash_collected', { precision: 14, scale: 2 }).default('0').notNull(),
    notes: text('notes'),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('driver_shifts_number_uq').on(t.shiftNumber),
    index('driver_shifts_driver_idx').on(t.driverId),
    index('driver_shifts_status_idx').on(t.status),
  ],
);

/* ------------------------------------------------------------------ */
/* Insiden pengiriman                                                  */
/* ------------------------------------------------------------------ */

export const deliveryIncidents = logistics.table(
  'delivery_incidents',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    merchantId: uuid('merchant_id')
      .notNull()
      .references(() => merchants.id, { onDelete: 'cascade' }),
    shipmentId: uuid('shipment_id').references(() => deliveryShipments.id, {
      onDelete: 'set null',
    }),
    driverId: uuid('driver_id').references(() => drivers.id, { onDelete: 'set null' }),
    incidentNumber: varchar('incident_number', { length: 32 }).notNull(),
    type: deliveryIncidentTypeEnum('type').default('other').notNull(),
    severity: deliveryIncidentSeverityEnum('severity').default('medium').notNull(),
    status: deliveryIncidentStatusEnum('status').default('open').notNull(),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    reportedAt: timestamp('reported_at', { withTimezone: true }).defaultNow().notNull(),
    resolvedAt: timestamp('resolved_at', { withTimezone: true }),
    resolution: text('resolution'),
    reportedBy: uuid('reported_by').references(() => users.id, { onDelete: 'set null' }),
    assignedTo: uuid('assigned_to').references(() => users.id, { onDelete: 'set null' }),
    metadata: jsonb('metadata').$type<Record<string, unknown>>(),
    createdAt,
    updatedAt,
  },
  (t) => [
    uniqueIndex('delivery_incidents_number_uq').on(t.incidentNumber),
    index('delivery_incidents_status_idx').on(t.status),
    index('delivery_incidents_shipment_idx').on(t.shipmentId),
    index('delivery_incidents_type_idx').on(t.type),
  ],
);
