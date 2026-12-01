import { and, asc, count, desc, eq, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  driverShifts,
  driverVehicles,
  drivers,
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
  dateOnlySchema,
  getDriver,
  getShift,
  getVehicle,
  logisticsScopeCondition,
  numericSchema,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const driverTypeSchema = z.enum(['internal', 'partner', 'freelance']);
const driverStatusSchema = z.enum(['active', 'inactive', 'suspended']);
const availabilitySchema = z.enum(['available', 'on_delivery', 'break', 'offline']);
const vehicleTypeSchema = z.enum(['motorcycle', 'car', 'van', 'truck', 'bicycle', 'other']);
const vehicleStatusSchema = z.enum(['active', 'maintenance', 'inactive']);
const shiftStatusSchema = z.enum(['open', 'closed']);

const driverListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  status: driverStatusSchema.optional(),
  availability: availabilitySchema.optional(),
  type: driverTypeSchema.optional(),
});

const driverCreateSchema = z.object({
  merchantId: z.uuid(),
  userId: z.uuid().optional(),
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  phone: z.string().trim().max(32).optional(),
  email: z.email().max(255).optional(),
  licenseNumber: z.string().trim().max(64).optional(),
  licenseExpiry: dateOnlySchema.optional(),
  type: driverTypeSchema.default('internal'),
  status: driverStatusSchema.default('active'),
  availability: availabilitySchema.default('offline'),
  rating: numericSchema.default('0'),
  totalDeliveries: z.coerce.number().int().min(0).default(0),
  notes: z.string().trim().max(2000).optional(),
});
const driverUpdateSchema = driverCreateSchema.omit({ merchantId: true }).partial();

const vehicleListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  driverId: z.uuid().optional(),
  type: vehicleTypeSchema.optional(),
  status: vehicleStatusSchema.optional(),
});

const vehicleCreateSchema = z.object({
  merchantId: z.uuid(),
  driverId: z.uuid().optional(),
  plateNumber: z.string().trim().min(2).max(32),
  type: vehicleTypeSchema.default('motorcycle'),
  brand: z.string().trim().max(120).optional(),
  model: z.string().trim().max(120).optional(),
  capacityKg: numericSchema.optional(),
  capacityVolume: numericSchema.optional(),
  status: vehicleStatusSchema.default('active'),
  insuranceExpiry: dateOnlySchema.optional(),
  notes: z.string().trim().max(2000).optional(),
});
const vehicleUpdateSchema = vehicleCreateSchema.omit({ merchantId: true }).partial();

const shiftListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  driverId: z.uuid().optional(),
  status: shiftStatusSchema.optional(),
});

const shiftCreateSchema = z.object({
  merchantId: z.uuid(),
  driverId: z.uuid(),
  vehicleId: z.uuid().optional(),
  shiftNumber: codeSchema.optional(),
  startedAt: z.coerce.date().optional(),
  startOdometer: numericSchema.optional(),
  notes: z.string().trim().max(2000).optional(),
});

const shiftCloseSchema = z.object({
  endedAt: z.coerce.date().optional(),
  endOdometer: numericSchema.optional(),
  totalDeliveries: z.coerce.number().int().min(0).optional(),
  totalDistanceKm: numericSchema.optional(),
  cashCollected: numericSchema.optional(),
  notes: z.string().trim().max(2000).optional(),
});

export const logisticsDriverRoutes = new Hono<AppEnv>();

/* ------------------------------- Drivers ------------------------------ */

logisticsDriverRoutes.get(
  '/drivers',
  requirePermission('logistics:read'),
  validate('query', driverListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(drivers.deletedAt)];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(drivers.merchantId, query.merchantId));
    if (query.status) conditions.push(eq(drivers.status, query.status));
    if (query.availability) conditions.push(eq(drivers.availability, query.availability));
    if (query.type) conditions.push(eq(drivers.type, query.type));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(drivers.code, term),
          ilike(drivers.name, term),
          ilike(drivers.phone, term),
          ilike(drivers.email, term),
          ilike(drivers.licenseNumber, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: drivers.id,
          merchantId: drivers.merchantId,
          merchantName: merchants.businessName,
          userId: drivers.userId,
          code: drivers.code,
          name: drivers.name,
          phone: drivers.phone,
          email: drivers.email,
          licenseNumber: drivers.licenseNumber,
          licenseExpiry: drivers.licenseExpiry,
          type: drivers.type,
          status: drivers.status,
          availability: drivers.availability,
          rating: drivers.rating,
          totalDeliveries: drivers.totalDeliveries,
          createdAt: drivers.createdAt,
        })
        .from(drivers)
        .innerJoin(merchants, eq(merchants.id, drivers.merchantId))
        .where(where)
        .orderBy(desc(drivers.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(drivers)
        .innerJoin(merchants, eq(merchants.id, drivers.merchantId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsDriverRoutes.post(
  '/drivers',
  requirePermission('logistics:write'),
  validate('json', driverCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });

    const code = body.code ?? generateCode('DRV');
    const [existing] = await db
      .select({ id: drivers.id })
      .from(drivers)
      .where(
        and(
          eq(drivers.merchantId, body.merchantId),
          eq(drivers.code, code),
          isNull(drivers.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Kode pengemudi sudah digunakan');

    const [created] = await db
      .insert(drivers)
      .values({
        merchantId: body.merchantId,
        userId: body.userId ?? null,
        code,
        name: body.name,
        phone: body.phone ?? null,
        email: body.email ?? null,
        licenseNumber: body.licenseNumber ?? null,
        licenseExpiry: body.licenseExpiry ?? null,
        type: body.type,
        status: body.status,
        availability: body.availability,
        rating: body.rating,
        totalDeliveries: body.totalDeliveries,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.driver.create',
      entityType: 'driver',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsDriverRoutes.get(
  '/drivers/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { driver } = await getDriver(c.req.param('id'), c.get('user'), c.get('permissions'));
    return ok(c, driver);
  },
);

logisticsDriverRoutes.patch(
  '/drivers/:id',
  requirePermission('logistics:write'),
  validate('json', driverUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { driver } = await getDriver(c.req.param('id'), user, permissions, { manage: true });

    if (body.code && body.code !== driver.code) {
      const [existing] = await db
        .select({ id: drivers.id })
        .from(drivers)
        .where(
          and(
            eq(drivers.merchantId, driver.merchantId),
            eq(drivers.code, body.code),
            isNull(drivers.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Kode pengemudi sudah digunakan');
    }

    const [updated] = await db
      .update(drivers)
      .set(body)
      .where(eq(drivers.id, driver.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.driver.update',
      entityType: 'driver',
      entityId: driver.id,
      oldValues: {
        code: driver.code,
        name: driver.name,
        status: driver.status,
        availability: driver.availability,
      },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsDriverRoutes.delete(
  '/drivers/:id',
  requirePermission('logistics:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { driver } = await getDriver(c.req.param('id'), user, permissions, { manage: true });
    await db
      .update(drivers)
      .set({ deletedAt: new Date(), status: 'inactive', availability: 'offline' })
      .where(eq(drivers.id, driver.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.driver.delete',
      entityType: 'driver',
      entityId: driver.id,
      oldValues: { code: driver.code, name: driver.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: driver.id, deleted: true });
  },
);

logisticsDriverRoutes.get(
  '/driver-options',
  requirePermission('logistics:read'),
  validate(
    'query',
    z.object({
      merchantId: z.uuid().optional(),
      search: z.string().trim().max(100).optional(),
      availability: availabilitySchema.optional(),
    }),
  ),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conditions: SQL[] = [isNull(drivers.deletedAt), eq(drivers.status, 'active')];
    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(drivers.merchantId, query.merchantId));
    if (query.availability) conditions.push(eq(drivers.availability, query.availability));
    if (query.search) conditions.push(ilike(drivers.name, `%${query.search}%`));

    const rows = await db
      .select({
        id: drivers.id,
        merchantId: drivers.merchantId,
        code: drivers.code,
        name: drivers.name,
        availability: drivers.availability,
      })
      .from(drivers)
      .where(and(...conditions))
      .orderBy(asc(drivers.name))
      .limit(100);
    return ok(c, rows);
  },
);

/* ------------------------------- Vehicles ----------------------------- */

logisticsDriverRoutes.get(
  '/vehicles',
  requirePermission('logistics:read'),
  validate('query', vehicleListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(driverVehicles.deletedAt)];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(driverVehicles.merchantId, query.merchantId));
    if (query.driverId) conditions.push(eq(driverVehicles.driverId, query.driverId));
    if (query.type) conditions.push(eq(driverVehicles.type, query.type));
    if (query.status) conditions.push(eq(driverVehicles.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(driverVehicles.plateNumber, term),
          ilike(driverVehicles.brand, term),
          ilike(driverVehicles.model, term),
          ilike(drivers.name, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: driverVehicles.id,
          merchantId: driverVehicles.merchantId,
          merchantName: merchants.businessName,
          driverId: driverVehicles.driverId,
          driverName: drivers.name,
          plateNumber: driverVehicles.plateNumber,
          type: driverVehicles.type,
          brand: driverVehicles.brand,
          model: driverVehicles.model,
          capacityKg: driverVehicles.capacityKg,
          capacityVolume: driverVehicles.capacityVolume,
          status: driverVehicles.status,
          insuranceExpiry: driverVehicles.insuranceExpiry,
          createdAt: driverVehicles.createdAt,
        })
        .from(driverVehicles)
        .innerJoin(merchants, eq(merchants.id, driverVehicles.merchantId))
        .leftJoin(drivers, eq(drivers.id, driverVehicles.driverId))
        .where(where)
        .orderBy(desc(driverVehicles.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(driverVehicles)
        .innerJoin(merchants, eq(merchants.id, driverVehicles.merchantId))
        .leftJoin(drivers, eq(drivers.id, driverVehicles.driverId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsDriverRoutes.post(
  '/vehicles',
  requirePermission('logistics:write'),
  validate('json', vehicleCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });
    if (body.driverId) {
      const { driver } = await getDriver(body.driverId, user, permissions);
      if (driver.merchantId !== body.merchantId) {
        throw ApiError.badRequest('Pengemudi tidak berasal dari merchant yang sama');
      }
    }

    const [existing] = await db
      .select({ id: driverVehicles.id })
      .from(driverVehicles)
      .where(
        and(
          eq(driverVehicles.merchantId, body.merchantId),
          eq(driverVehicles.plateNumber, body.plateNumber),
          isNull(driverVehicles.deletedAt),
        ),
      )
      .limit(1);
    if (existing) throw ApiError.conflict('Nomor polisi sudah terdaftar');

    const [created] = await db
      .insert(driverVehicles)
      .values({
        merchantId: body.merchantId,
        driverId: body.driverId ?? null,
        plateNumber: body.plateNumber,
        type: body.type,
        brand: body.brand ?? null,
        model: body.model ?? null,
        capacityKg: body.capacityKg ?? null,
        capacityVolume: body.capacityVolume ?? null,
        status: body.status,
        insuranceExpiry: body.insuranceExpiry ?? null,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.vehicle.create',
      entityType: 'driver_vehicle',
      entityId: created!.id,
      newValues: { plateNumber: created!.plateNumber, type: created!.type },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsDriverRoutes.get(
  '/vehicles/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { vehicle } = await getVehicle(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, vehicle);
  },
);

logisticsDriverRoutes.patch(
  '/vehicles/:id',
  requirePermission('logistics:write'),
  validate('json', vehicleUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { vehicle } = await getVehicle(c.req.param('id'), user, permissions, {
      manage: true,
    });

    if (body.driverId) {
      const { driver } = await getDriver(body.driverId, user, permissions);
      if (driver.merchantId !== vehicle.merchantId) {
        throw ApiError.badRequest('Pengemudi tidak berasal dari merchant yang sama');
      }
    }
    if (body.plateNumber && body.plateNumber !== vehicle.plateNumber) {
      const [existing] = await db
        .select({ id: driverVehicles.id })
        .from(driverVehicles)
        .where(
          and(
            eq(driverVehicles.merchantId, vehicle.merchantId),
            eq(driverVehicles.plateNumber, body.plateNumber),
            isNull(driverVehicles.deletedAt),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Nomor polisi sudah terdaftar');
    }

    const [updated] = await db
      .update(driverVehicles)
      .set(body)
      .where(eq(driverVehicles.id, vehicle.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.vehicle.update',
      entityType: 'driver_vehicle',
      entityId: vehicle.id,
      oldValues: { plateNumber: vehicle.plateNumber, status: vehicle.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

logisticsDriverRoutes.delete(
  '/vehicles/:id',
  requirePermission('logistics:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { vehicle } = await getVehicle(c.req.param('id'), user, permissions, {
      manage: true,
    });
    await db
      .update(driverVehicles)
      .set({ deletedAt: new Date(), status: 'inactive' })
      .where(eq(driverVehicles.id, vehicle.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.vehicle.delete',
      entityType: 'driver_vehicle',
      entityId: vehicle.id,
      oldValues: { plateNumber: vehicle.plateNumber },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: vehicle.id, deleted: true });
  },
);

logisticsDriverRoutes.get(
  '/vehicle-options',
  requirePermission('logistics:read'),
  validate(
    'query',
    z.object({
      merchantId: z.uuid().optional(),
      driverId: z.uuid().optional(),
      search: z.string().trim().max(100).optional(),
    }),
  ),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const conditions: SQL[] = [
      isNull(driverVehicles.deletedAt),
      eq(driverVehicles.status, 'active'),
    ];
    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(driverVehicles.merchantId, query.merchantId));
    if (query.driverId) conditions.push(eq(driverVehicles.driverId, query.driverId));
    if (query.search) conditions.push(ilike(driverVehicles.plateNumber, `%${query.search}%`));

    const rows = await db
      .select({
        id: driverVehicles.id,
        merchantId: driverVehicles.merchantId,
        driverId: driverVehicles.driverId,
        plateNumber: driverVehicles.plateNumber,
        type: driverVehicles.type,
      })
      .from(driverVehicles)
      .where(and(...conditions))
      .orderBy(asc(driverVehicles.plateNumber))
      .limit(100);
    return ok(c, rows);
  },
);

/* -------------------------------- Shifts ------------------------------ */

logisticsDriverRoutes.get(
  '/shifts',
  requirePermission('logistics:read'),
  validate('query', shiftListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = logisticsScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(driverShifts.merchantId, query.merchantId));
    if (query.driverId) conditions.push(eq(driverShifts.driverId, query.driverId));
    if (query.status) conditions.push(eq(driverShifts.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(driverShifts.shiftNumber, term),
          ilike(drivers.name, term),
          ilike(drivers.code, term),
          ilike(merchants.businessName, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: driverShifts.id,
          merchantId: driverShifts.merchantId,
          merchantName: merchants.businessName,
          driverId: driverShifts.driverId,
          driverName: drivers.name,
          vehicleId: driverShifts.vehicleId,
          plateNumber: driverVehicles.plateNumber,
          shiftNumber: driverShifts.shiftNumber,
          status: driverShifts.status,
          startedAt: driverShifts.startedAt,
          endedAt: driverShifts.endedAt,
          startOdometer: driverShifts.startOdometer,
          endOdometer: driverShifts.endOdometer,
          totalDeliveries: driverShifts.totalDeliveries,
          totalDistanceKm: driverShifts.totalDistanceKm,
          cashCollected: driverShifts.cashCollected,
        })
        .from(driverShifts)
        .innerJoin(merchants, eq(merchants.id, driverShifts.merchantId))
        .innerJoin(drivers, eq(drivers.id, driverShifts.driverId))
        .leftJoin(driverVehicles, eq(driverVehicles.id, driverShifts.vehicleId))
        .where(where)
        .orderBy(desc(driverShifts.startedAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(driverShifts)
        .innerJoin(merchants, eq(merchants.id, driverShifts.merchantId))
        .innerJoin(drivers, eq(drivers.id, driverShifts.driverId))
        .where(where),
    ]);

    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

logisticsDriverRoutes.post(
  '/shifts',
  requirePermission('logistics:write'),
  validate('json', shiftCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertLogisticsAccess(body.merchantId, user, permissions, { manage: true });

    const { driver } = await getDriver(body.driverId, user, permissions);
    if (driver.merchantId !== body.merchantId) {
      throw ApiError.badRequest('Pengemudi tidak berasal dari merchant yang sama');
    }
    if (body.vehicleId) {
      const { vehicle } = await getVehicle(body.vehicleId, user, permissions);
      if (vehicle.merchantId !== body.merchantId) {
        throw ApiError.badRequest('Kendaraan tidak berasal dari merchant yang sama');
      }
    }

    const [openShift] = await db
      .select({ id: driverShifts.id })
      .from(driverShifts)
      .where(
        and(eq(driverShifts.driverId, body.driverId), eq(driverShifts.status, 'open')),
      )
      .limit(1);
    if (openShift) throw ApiError.conflict('Pengemudi masih memiliki shift terbuka');

    const [created] = await db
      .insert(driverShifts)
      .values({
        merchantId: body.merchantId,
        driverId: body.driverId,
        vehicleId: body.vehicleId ?? null,
        shiftNumber: body.shiftNumber ?? generateCode('SHF'),
        startedAt: body.startedAt ?? new Date(),
        startOdometer: body.startOdometer ?? null,
        notes: body.notes ?? null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shift.open',
      entityType: 'driver_shift',
      entityId: created!.id,
      newValues: { shiftNumber: created!.shiftNumber, driverId: created!.driverId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

logisticsDriverRoutes.get(
  '/shifts/:id',
  requirePermission('logistics:read'),
  async (c) => {
    const { shift } = await getShift(c.req.param('id'), c.get('user'), c.get('permissions'));
    return ok(c, shift);
  },
);

logisticsDriverRoutes.post(
  '/shifts/:id/close',
  requirePermission('logistics:write'),
  validate('json', shiftCloseSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { shift } = await getShift(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (shift.status === 'closed') throw ApiError.conflict('Shift sudah ditutup');

    const [updated] = await db
      .update(driverShifts)
      .set({
        status: 'closed',
        endedAt: body.endedAt ?? new Date(),
        endOdometer: body.endOdometer ?? null,
        totalDeliveries: body.totalDeliveries ?? shift.totalDeliveries,
        totalDistanceKm: body.totalDistanceKm ?? null,
        cashCollected: body.cashCollected ?? shift.cashCollected,
        notes: body.notes ?? shift.notes,
      })
      .where(eq(driverShifts.id, shift.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'logistics.shift.close',
      entityType: 'driver_shift',
      entityId: shift.id,
      oldValues: { status: shift.status },
      newValues: { status: 'closed' },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);
