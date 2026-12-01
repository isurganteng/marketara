import { and, count, desc, eq, ilike, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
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
import { writeAuditLog } from '../../lib/audit';
import type { AppEnv } from '../../lib/app-env';
import { ApiError } from '../../lib/errors';
import { getPagination, ok, paginated } from '../../lib/http';
import { generateCode } from '../../lib/slug';
import { validate } from '../../lib/validator';
import { requirePermission } from '../../middleware/auth';
import { getClientIp } from '../../services/auth';
import {
  assertServiceAccess,
  contractScopeCondition,
  dateOnlySchema,
  getContract,
  getListing,
  getPackage,
  getProvider,
  getQuote,
  getRequest,
  getReview,
  numericSchema,
  ratingSchema,
  requestScopeCondition,
  reviewScopeCondition,
} from './shared';

const requestStatusSchema = z.enum([
  'draft',
  'submitted',
  'quoted',
  'accepted',
  'in_progress',
  'completed',
  'cancelled',
  'disputed',
]);
const quoteStatusSchema = z.enum([
  'pending',
  'submitted',
  'accepted',
  'rejected',
  'expired',
  'withdrawn',
]);
const contractStatusSchema = z.enum(['draft', 'active', 'completed', 'terminated']);
const reviewStatusSchema = z.enum(['pending', 'published', 'hidden']);

const requestListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  listingId: z.uuid().optional(),
  status: requestStatusSchema.optional(),
});
const requestCreateSchema = z.object({
  merchantId: z.uuid(),
  providerId: z.uuid(),
  listingId: z.uuid().optional(),
  packageId: z.uuid().optional(),
  title: z.string().trim().min(2).max(255),
  description: z.string().trim().max(8000).optional(),
  budgetMin: numericSchema.optional(),
  budgetMax: numericSchema.optional(),
  currency: z.string().trim().length(3).default('IDR'),
  expectedStartDate: dateOnlySchema.optional(),
  status: requestStatusSchema.default('draft'),
});
const requestUpdateSchema = z.object({
  title: z.string().trim().min(2).max(255).optional(),
  description: z.string().trim().max(8000).optional().nullable(),
  budgetMin: numericSchema.optional().nullable(),
  budgetMax: numericSchema.optional().nullable(),
  expectedStartDate: dateOnlySchema.optional().nullable(),
});

const quoteListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  requestId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  status: quoteStatusSchema.optional(),
});
const quoteCreateSchema = z.object({
  requestId: z.uuid(),
  amount: numericSchema,
  currency: z.string().trim().length(3).default('IDR'),
  durationDays: z.coerce.number().int().min(0).max(3650).optional(),
  validUntil: dateOnlySchema.optional(),
  status: quoteStatusSchema.default('submitted'),
  proposal: z.string().trim().max(8000).optional(),
});

const contractListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  merchantId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  status: contractStatusSchema.optional(),
});
const contractCreateSchema = z.object({
  merchantId: z.uuid(),
  providerId: z.uuid(),
  requestId: z.uuid().optional(),
  quoteId: z.uuid().optional(),
  title: z.string().trim().min(2).max(255),
  amount: numericSchema.default('0'),
  currency: z.string().trim().length(3).default('IDR'),
  startDate: dateOnlySchema.optional(),
  endDate: dateOnlySchema.optional(),
  status: contractStatusSchema.default('draft'),
  terms: z.string().trim().max(8000).optional(),
});
const contractUpdateSchema = contractCreateSchema
  .omit({ merchantId: true, providerId: true })
  .partial();

const reviewListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  merchantId: z.uuid().optional(),
  providerId: z.uuid().optional(),
  listingId: z.uuid().optional(),
  requestId: z.uuid().optional(),
  status: reviewStatusSchema.optional(),
  rating: z.coerce.number().int().min(1).max(5).optional(),
});
const reviewCreateSchema = z.object({
  merchantId: z.uuid(),
  providerId: z.uuid(),
  listingId: z.uuid().optional(),
  requestId: z.uuid().optional(),
  rating: ratingSchema,
  title: z.string().trim().max(255).optional(),
  comment: z.string().trim().max(4000).optional(),
  status: reviewStatusSchema.default('pending'),
});
const reviewUpdateSchema = reviewCreateSchema
  .omit({ merchantId: true, providerId: true })
  .partial();

export const serviceRequestRoutes = new Hono<AppEnv>();

/* ------------------------------- Requests ----------------------------- */

serviceRequestRoutes.get(
  '/requests',
  requirePermission('service:read'),
  validate('query', requestListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = requestScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceRequests.merchantId, query.merchantId));
    if (query.providerId) conditions.push(eq(serviceRequests.providerId, query.providerId));
    if (query.listingId) conditions.push(eq(serviceRequests.listingId, query.listingId));
    if (query.status) conditions.push(eq(serviceRequests.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(serviceRequests.requestNumber, term),
          ilike(serviceRequests.title, term),
          ilike(serviceRequests.description, term),
          ilike(serviceProviders.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: serviceRequests.id,
          merchantId: serviceRequests.merchantId,
          merchantName: merchants.businessName,
          providerId: serviceRequests.providerId,
          providerName: serviceProviders.name,
          listingId: serviceRequests.listingId,
          listingTitle: serviceListings.title,
          requestNumber: serviceRequests.requestNumber,
          title: serviceRequests.title,
          description: serviceRequests.description,
          budgetMin: serviceRequests.budgetMin,
          budgetMax: serviceRequests.budgetMax,
          currency: serviceRequests.currency,
          expectedStartDate: serviceRequests.expectedStartDate,
          status: serviceRequests.status,
          createdAt: serviceRequests.createdAt,
        })
        .from(serviceRequests)
        .innerJoin(merchants, eq(merchants.id, serviceRequests.merchantId))
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceRequests.providerId))
        .leftJoin(serviceListings, eq(serviceListings.id, serviceRequests.listingId))
        .where(where)
        .orderBy(desc(serviceRequests.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(serviceRequests)
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceRequests.providerId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceRequestRoutes.post(
  '/requests',
  requirePermission('service:write'),
  validate('json', requestCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertServiceAccess(body.merchantId, user, permissions, { manage: true });
    const { provider } = await getProvider(body.providerId, user, permissions);
    if (body.listingId) {
      const { listing } = await getListing(body.listingId, user, permissions);
      if (listing.providerId !== provider.id) {
        throw ApiError.badRequest('Listing bukan milik penyedia jasa yang dipilih');
      }
    }
    if (body.packageId) {
      const { package: pkg } = await getPackage(body.packageId, user, permissions);
      if (body.listingId && pkg.listingId !== body.listingId) {
        throw ApiError.badRequest('Paket bukan milik listing yang dipilih');
      }
    }
    if (body.budgetMin && body.budgetMax && Number(body.budgetMin) > Number(body.budgetMax)) {
      throw ApiError.badRequest('Anggaran minimum tidak boleh melebihi anggaran maksimum');
    }

    const [created] = await db
      .insert(serviceRequests)
      .values({
        merchantId: body.merchantId,
        providerId: body.providerId,
        listingId: body.listingId ?? null,
        packageId: body.packageId ?? null,
        requestNumber: generateCode('REQ'),
        title: body.title,
        description: body.description ?? null,
        budgetMin: body.budgetMin ?? null,
        budgetMax: body.budgetMax ?? null,
        currency: body.currency,
        expectedStartDate: body.expectedStartDate ?? null,
        status: body.status,
        requestedBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.request.create',
      entityType: 'service_request',
      entityId: created!.id,
      newValues: { requestNumber: created!.requestNumber, title: created!.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceRequestRoutes.get(
  '/requests/:id',
  requirePermission('service:read'),
  async (c) => {
    const { request } = await getRequest(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    const quotes = await db
      .select()
      .from(serviceQuotes)
      .where(eq(serviceQuotes.requestId, request.id))
      .orderBy(desc(serviceQuotes.createdAt));
    return ok(c, { ...request, quotes });
  },
);

serviceRequestRoutes.patch(
  '/requests/:id',
  requirePermission('service:write'),
  validate('json', requestUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { request } = await getRequest(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (['completed', 'cancelled'].includes(request.status)) {
      throw ApiError.conflict('Permintaan yang selesai atau dibatalkan tidak dapat diubah');
    }
    const budgetMin = body.budgetMin ?? request.budgetMin;
    const budgetMax = body.budgetMax ?? request.budgetMax;
    if (budgetMin && budgetMax && Number(budgetMin) > Number(budgetMax)) {
      throw ApiError.badRequest('Anggaran minimum tidak boleh melebihi anggaran maksimum');
    }
    const [updated] = await db
      .update(serviceRequests)
      .set(body)
      .where(eq(serviceRequests.id, request.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.request.update',
      entityType: 'service_request',
      entityId: request.id,
      oldValues: { status: request.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const REQUEST_ACTIONS: Record<
  string,
  { from: string[]; to: string; label: string }
> = {
  submit: { from: ['draft'], to: 'submitted', label: 'diajukan' },
  cancel: {
    from: ['draft', 'submitted', 'quoted', 'accepted', 'in_progress'],
    to: 'cancelled',
    label: 'dibatalkan',
  },
  complete: {
    from: ['accepted', 'in_progress'],
    to: 'completed',
    label: 'diselesaikan',
  },
};

serviceRequestRoutes.post(
  '/requests/:id/:action',
  requirePermission('service:write'),
  async (c) => {
    const action = c.req.param('action');
    const config = REQUEST_ACTIONS[action];
    if (!config) throw ApiError.notFound('Aksi permintaan tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { request } = await getRequest(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (!config.from.includes(request.status)) {
      throw ApiError.conflict(`Permintaan tidak dapat ${config.label} pada status ${request.status}`);
    }
    const [updated] = await db
      .update(serviceRequests)
      .set({ status: config.to } as never)
      .where(eq(serviceRequests.id, request.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: `service.request.${action}`,
      entityType: 'service_request',
      entityId: request.id,
      oldValues: { status: request.status },
      newValues: { status: config.to },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* -------------------------------- Quotes ------------------------------ */

serviceRequestRoutes.get(
  '/quotes',
  requirePermission('service:read'),
  validate('query', quoteListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = requestScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.requestId) conditions.push(eq(serviceQuotes.requestId, query.requestId));
    if (query.providerId) conditions.push(eq(serviceQuotes.providerId, query.providerId));
    if (query.status) conditions.push(eq(serviceQuotes.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: serviceQuotes.id,
          requestId: serviceQuotes.requestId,
          requestNumber: serviceRequests.requestNumber,
          requestTitle: serviceRequests.title,
          providerId: serviceQuotes.providerId,
          providerName: serviceProviders.name,
          quoteNumber: serviceQuotes.quoteNumber,
          amount: serviceQuotes.amount,
          currency: serviceQuotes.currency,
          durationDays: serviceQuotes.durationDays,
          validUntil: serviceQuotes.validUntil,
          status: serviceQuotes.status,
          proposal: serviceQuotes.proposal,
          createdAt: serviceQuotes.createdAt,
        })
        .from(serviceQuotes)
        .innerJoin(serviceRequests, eq(serviceRequests.id, serviceQuotes.requestId))
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceQuotes.providerId))
        .where(where)
        .orderBy(desc(serviceQuotes.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(serviceQuotes)
        .innerJoin(serviceRequests, eq(serviceRequests.id, serviceQuotes.requestId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceRequestRoutes.post(
  '/quotes',
  requirePermission('service:write'),
  validate('json', quoteCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { request } = await getRequest(body.requestId, user, permissions, {
      manage: true,
    });
    if (['completed', 'cancelled'].includes(request.status)) {
      throw ApiError.conflict('Permintaan sudah selesai atau dibatalkan');
    }

    const [created] = await db
      .insert(serviceQuotes)
      .values({
        requestId: request.id,
        providerId: request.providerId,
        quoteNumber: generateCode('QTE'),
        amount: body.amount,
        currency: body.currency,
        durationDays: body.durationDays ?? null,
        validUntil: body.validUntil ?? null,
        status: body.status,
        proposal: body.proposal ?? null,
        createdBy: user.id,
      })
      .returning();

    if (request.status === 'submitted') {
      await db
        .update(serviceRequests)
        .set({ status: 'quoted' })
        .where(eq(serviceRequests.id, request.id));
    }

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.quote.create',
      entityType: 'service_quote',
      entityId: created!.id,
      newValues: { quoteNumber: created!.quoteNumber, amount: created!.amount },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceRequestRoutes.post(
  '/quotes/:id/accept',
  requirePermission('service:write'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { quote, request } = await getQuote(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (!['pending', 'submitted'].includes(quote.status)) {
      throw ApiError.conflict('Penawaran tidak dapat diterima pada status ini');
    }

    const [accepted] = await db
      .update(serviceQuotes)
      .set({ status: 'accepted' })
      .where(eq(serviceQuotes.id, quote.id))
      .returning();
    await db
      .update(serviceQuotes)
      .set({ status: 'rejected' })
      .where(
        and(
          eq(serviceQuotes.requestId, quote.requestId),
          eq(serviceQuotes.status, 'submitted'),
        ),
      );
    await db
      .update(serviceRequests)
      .set({ status: 'accepted' })
      .where(eq(serviceRequests.id, request.id));

    const [existingContract] = await db
      .select({ id: serviceContracts.id })
      .from(serviceContracts)
      .where(eq(serviceContracts.quoteId, quote.id))
      .limit(1);
    let contract = existingContract;
    if (!existingContract) {
      const [created] = await db
        .insert(serviceContracts)
        .values({
          merchantId: request.merchantId,
          providerId: quote.providerId,
          requestId: request.id,
          quoteId: quote.id,
          contractNumber: generateCode('CTR'),
          title: request.title,
          amount: quote.amount,
          currency: quote.currency,
          startDate: new Date().toISOString().slice(0, 10),
          status: 'active',
          signedAt: new Date(),
        })
        .returning();
      contract = { id: created!.id };
    }

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.quote.accept',
      entityType: 'service_quote',
      entityId: quote.id,
      oldValues: { status: quote.status },
      newValues: { status: 'accepted', contractId: contract?.id ?? null },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { quote: accepted, requestId: request.id, contractId: contract?.id ?? null });
  },
);

serviceRequestRoutes.post(
  '/quotes/:id/reject',
  requirePermission('service:write'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { quote } = await getQuote(c.req.param('id'), user, permissions, { manage: true });
    if (!['pending', 'submitted'].includes(quote.status)) {
      throw ApiError.conflict('Penawaran tidak dapat ditolak pada status ini');
    }
    const [updated] = await db
      .update(serviceQuotes)
      .set({ status: 'rejected' })
      .where(eq(serviceQuotes.id, quote.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.quote.reject',
      entityType: 'service_quote',
      entityId: quote.id,
      oldValues: { status: quote.status },
      newValues: { status: 'rejected' },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* ------------------------------- Contracts ---------------------------- */

serviceRequestRoutes.get(
  '/contracts',
  requirePermission('service:read'),
  validate('query', contractListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = contractScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceContracts.merchantId, query.merchantId));
    if (query.providerId) conditions.push(eq(serviceContracts.providerId, query.providerId));
    if (query.status) conditions.push(eq(serviceContracts.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(serviceContracts.contractNumber, term),
          ilike(serviceContracts.title, term),
          ilike(serviceProviders.name, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: serviceContracts.id,
          merchantId: serviceContracts.merchantId,
          merchantName: merchants.businessName,
          providerId: serviceContracts.providerId,
          providerName: serviceProviders.name,
          requestId: serviceContracts.requestId,
          quoteId: serviceContracts.quoteId,
          contractNumber: serviceContracts.contractNumber,
          title: serviceContracts.title,
          amount: serviceContracts.amount,
          currency: serviceContracts.currency,
          startDate: serviceContracts.startDate,
          endDate: serviceContracts.endDate,
          status: serviceContracts.status,
          signedAt: serviceContracts.signedAt,
          createdAt: serviceContracts.createdAt,
        })
        .from(serviceContracts)
        .innerJoin(merchants, eq(merchants.id, serviceContracts.merchantId))
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceContracts.providerId))
        .where(where)
        .orderBy(desc(serviceContracts.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(serviceContracts)
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceContracts.providerId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceRequestRoutes.post(
  '/contracts',
  requirePermission('service:write'),
  validate('json', contractCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertServiceAccess(body.merchantId, user, permissions, { manage: true });
    const { provider } = await getProvider(body.providerId, user, permissions);
    if (provider.merchantId !== body.merchantId) {
      throw ApiError.badRequest('Penyedia jasa tidak berasal dari merchant yang sama');
    }
    if (body.startDate && body.endDate && body.startDate > body.endDate) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }

    const [created] = await db
      .insert(serviceContracts)
      .values({
        merchantId: body.merchantId,
        providerId: body.providerId,
        requestId: body.requestId ?? null,
        quoteId: body.quoteId ?? null,
        contractNumber: generateCode('CTR'),
        title: body.title,
        amount: body.amount,
        currency: body.currency,
        startDate: body.startDate ?? null,
        endDate: body.endDate ?? null,
        status: body.status,
        terms: body.terms ?? null,
        signedAt: body.status === 'active' ? new Date() : null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.contract.create',
      entityType: 'service_contract',
      entityId: created!.id,
      newValues: { contractNumber: created!.contractNumber, title: created!.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceRequestRoutes.get(
  '/contracts/:id',
  requirePermission('service:read'),
  async (c) => {
    const { contract } = await getContract(
      c.req.param('id'),
      c.get('user'),
      c.get('permissions'),
    );
    return ok(c, contract);
  },
);

serviceRequestRoutes.patch(
  '/contracts/:id',
  requirePermission('service:write'),
  validate('json', contractUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { contract } = await getContract(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const startDate = body.startDate ?? contract.startDate;
    const endDate = body.endDate ?? contract.endDate;
    if (startDate && endDate && startDate > endDate) {
      throw ApiError.badRequest('Tanggal mulai tidak boleh melebihi tanggal berakhir');
    }
    const [updated] = await db
      .update(serviceContracts)
      .set(body)
      .where(eq(serviceContracts.id, contract.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.contract.update',
      entityType: 'service_contract',
      entityId: contract.id,
      oldValues: { status: contract.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

const CONTRACT_ACTIONS: Record<string, { from: string[]; to: string; label: string }> = {
  activate: { from: ['draft'], to: 'active', label: 'diaktifkan' },
  complete: { from: ['active'], to: 'completed', label: 'diselesaikan' },
  terminate: {
    from: ['draft', 'active'],
    to: 'terminated',
    label: 'dihentikan',
  },
};

serviceRequestRoutes.post(
  '/contracts/:id/:action',
  requirePermission('service:write'),
  async (c) => {
    const action = c.req.param('action');
    const config = CONTRACT_ACTIONS[action];
    if (!config) throw ApiError.notFound('Aksi kontrak tidak dikenal');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { contract } = await getContract(c.req.param('id'), user, permissions, {
      manage: true,
    });
    if (!config.from.includes(contract.status)) {
      throw ApiError.conflict(`Kontrak tidak dapat ${config.label} pada status ${contract.status}`);
    }
    const [updated] = await db
      .update(serviceContracts)
      .set({
        status: config.to,
        signedAt:
          config.to === 'active' && !contract.signedAt ? new Date() : contract.signedAt,
      } as never)
      .where(eq(serviceContracts.id, contract.id))
      .returning();
    if (config.to === 'completed') {
      const [provider] = await db
        .select({ completedOrders: serviceProviders.completedOrders })
        .from(serviceProviders)
        .where(eq(serviceProviders.id, contract.providerId))
        .limit(1);
      await db
        .update(serviceProviders)
        .set({ completedOrders: (provider?.completedOrders ?? 0) + 1 })
        .where(eq(serviceProviders.id, contract.providerId));
    }

    await writeAuditLog({
      actorUserId: user.id,
      action: `service.contract.${action}`,
      entityType: 'service_contract',
      entityId: contract.id,
      oldValues: { status: contract.status },
      newValues: { status: config.to },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

/* -------------------------------- Reviews ----------------------------- */

serviceRequestRoutes.get(
  '/reviews',
  requirePermission('service:read'),
  validate('query', reviewListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = reviewScopeCondition(user, permissions);
    if (scope) conditions.push(scope);
    if (query.merchantId) conditions.push(eq(serviceReviews.merchantId, query.merchantId));
    if (query.providerId) conditions.push(eq(serviceReviews.providerId, query.providerId));
    if (query.listingId) conditions.push(eq(serviceReviews.listingId, query.listingId));
    if (query.requestId) conditions.push(eq(serviceReviews.requestId, query.requestId));
    if (query.status) conditions.push(eq(serviceReviews.status, query.status));
    if (query.rating) conditions.push(eq(serviceReviews.rating, query.rating));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: serviceReviews.id,
          merchantId: serviceReviews.merchantId,
          merchantName: merchants.businessName,
          providerId: serviceReviews.providerId,
          providerName: serviceProviders.name,
          listingId: serviceReviews.listingId,
          listingTitle: serviceListings.title,
          requestId: serviceReviews.requestId,
          rating: serviceReviews.rating,
          title: serviceReviews.title,
          comment: serviceReviews.comment,
          status: serviceReviews.status,
          createdAt: serviceReviews.createdAt,
        })
        .from(serviceReviews)
        .innerJoin(merchants, eq(merchants.id, serviceReviews.merchantId))
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceReviews.providerId))
        .leftJoin(serviceListings, eq(serviceListings.id, serviceReviews.listingId))
        .where(where)
        .orderBy(desc(serviceReviews.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(serviceReviews)
        .innerJoin(serviceProviders, eq(serviceProviders.id, serviceReviews.providerId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

serviceRequestRoutes.post(
  '/reviews',
  requirePermission('service:write'),
  validate('json', reviewCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await assertServiceAccess(body.merchantId, user, permissions, { manage: true });
    const { provider } = await getProvider(body.providerId, user, permissions);
    if (body.listingId) {
      const { listing } = await getListing(body.listingId, user, permissions);
      if (listing.providerId !== provider.id) {
        throw ApiError.badRequest('Listing bukan milik penyedia jasa yang dipilih');
      }
    }
    if (body.requestId) {
      const { request } = await getRequest(body.requestId, user, permissions);
      if (request.merchantId !== body.merchantId || request.providerId !== provider.id) {
        throw ApiError.badRequest('Permintaan tidak sesuai dengan pelanggan dan penyedia');
      }
    }

    const [created] = await db
      .insert(serviceReviews)
      .values({
        merchantId: body.merchantId,
        providerId: body.providerId,
        listingId: body.listingId ?? null,
        requestId: body.requestId ?? null,
        rating: body.rating,
        title: body.title ?? null,
        comment: body.comment ?? null,
        status: body.status,
        reviewedBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.review.create',
      entityType: 'service_review',
      entityId: created!.id,
      newValues: { providerId: created!.providerId, rating: created!.rating },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

serviceRequestRoutes.get(
  '/reviews/:id',
  requirePermission('service:read'),
  async (c) => {
    const { review } = await getReview(c.req.param('id'), c.get('user'), c.get('permissions'));
    return ok(c, review);
  },
);

serviceRequestRoutes.patch(
  '/reviews/:id',
  requirePermission('service:write'),
  validate('json', reviewUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const { review } = await getReview(c.req.param('id'), user, permissions, {
      manage: true,
    });
    const [updated] = await db
      .update(serviceReviews)
      .set(body)
      .where(eq(serviceReviews.id, review.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'service.review.update',
      entityType: 'service_review',
      entityId: review.id,
      oldValues: { rating: review.rating, status: review.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);
