import { and, asc, count, desc, eq, gte, ilike, isNull, or, type SQL } from 'drizzle-orm';
import { Hono } from 'hono';
import { z } from 'zod';
import { db } from '../../db';
import {
  communityComments,
  communityEvents,
  communityGroups,
  communityMembers,
  communityPosts,
  eventRegistrations,
  markets,
  merchants,
  users,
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
  assertEngagementAccess,
  engagementScopeCondition,
  getComment,
  getEvent,
  getGroup,
  getMember,
  getPost,
  getRegistration,
} from './shared';

const codeSchema = z
  .string()
  .trim()
  .min(2)
  .max(64)
  .regex(/^[A-Za-z0-9_-]+$/, 'Gunakan huruf, angka, garis bawah, atau tanda hubung');
const groupTypeSchema = z.enum(['community', 'association', 'cooperative', 'forum', 'program']);
const groupStatusSchema = z.enum(['active', 'inactive', 'archived']);
const memberRoleSchema = z.enum(['member', 'moderator', 'admin']);
const memberStatusSchema = z.enum(['active', 'inactive', 'pending']);
const postTypeSchema = z.enum(['announcement', 'discussion', 'question', 'event']);
const postStatusSchema = z.enum(['draft', 'published', 'hidden']);
const commentStatusSchema = z.enum(['visible', 'hidden']);
const eventTypeSchema = z.enum(['workshop', 'training', 'bazaar', 'meeting', 'webinar', 'other']);
const eventStatusSchema = z.enum(['draft', 'published', 'ongoing', 'completed', 'cancelled']);
const registrationStatusSchema = z.enum([
  'registered',
  'confirmed',
  'attended',
  'cancelled',
  'no_show',
]);

const groupListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  type: groupTypeSchema.optional(),
  status: groupStatusSchema.optional(),
  marketId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
});
const groupCreateSchema = z.object({
  code: codeSchema.optional(),
  name: z.string().trim().min(2).max(255),
  description: z.string().trim().max(4000).optional(),
  type: groupTypeSchema.default('community'),
  status: groupStatusSchema.default('active'),
  marketId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
});
const groupUpdateSchema = groupCreateSchema.partial();

const memberListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  groupId: z.uuid().optional(),
  userId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  role: memberRoleSchema.optional(),
  status: memberStatusSchema.optional(),
});
const memberCreateSchema = z.object({
  groupId: z.uuid(),
  userId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  role: memberRoleSchema.default('member'),
  status: memberStatusSchema.default('active'),
});
const memberUpdateSchema = z.object({
  role: memberRoleSchema.optional(),
  status: memberStatusSchema.optional(),
});

const postListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  groupId: z.uuid().optional(),
  type: postTypeSchema.optional(),
  status: postStatusSchema.optional(),
});
const postCreateSchema = z.object({
  groupId: z.uuid(),
  authorUserId: z.uuid().optional(),
  type: postTypeSchema.default('discussion'),
  status: postStatusSchema.default('published'),
  title: z.string().trim().min(2).max(255),
  content: z.string().trim().max(20000).optional(),
  isPinned: z.boolean().default(false),
});
const postUpdateSchema = postCreateSchema
  .omit({ groupId: true, authorUserId: true })
  .partial();

const commentListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(100),
  postId: z.uuid().optional(),
  status: commentStatusSchema.optional(),
});
const commentCreateSchema = z.object({
  postId: z.uuid(),
  authorUserId: z.uuid().optional(),
  parentId: z.uuid().optional(),
  content: z.string().trim().min(1).max(8000),
  status: commentStatusSchema.default('visible'),
});
const commentUpdateSchema = z.object({
  content: z.string().trim().min(1).max(8000).optional(),
  status: commentStatusSchema.optional(),
});

const eventListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  search: z.string().trim().max(100).optional(),
  groupId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  type: eventTypeSchema.optional(),
  status: eventStatusSchema.optional(),
  dateFrom: z.coerce.date().optional(),
});
const eventCreateSchema = z.object({
  groupId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  title: z.string().trim().min(2).max(255),
  description: z.string().trim().max(8000).optional(),
  eventType: eventTypeSchema.default('workshop'),
  status: eventStatusSchema.default('draft'),
  startsAt: z.coerce.date(),
  endsAt: z.coerce.date().optional(),
  location: z.string().trim().max(255).optional(),
  isOnline: z.boolean().default(false),
  capacity: z.coerce.number().int().min(1).max(1000000).optional(),
});
const eventUpdateSchema = eventCreateSchema.omit({ groupId: true }).partial();

const registrationListSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
  eventId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  userId: z.uuid().optional(),
  status: registrationStatusSchema.optional(),
});
const registrationCreateSchema = z.object({
  eventId: z.uuid(),
  userId: z.uuid().optional(),
  merchantId: z.uuid().optional(),
  status: registrationStatusSchema.default('registered'),
});
const registrationUpdateSchema = z.object({
  status: registrationStatusSchema.optional(),
});

async function refreshMemberCount(groupId: string) {
  const [row] = await db
    .select({ total: count() })
    .from(communityMembers)
    .where(and(eq(communityMembers.groupId, groupId), eq(communityMembers.status, 'active')));
  await db
    .update(communityGroups)
    .set({ memberCount: row?.total ?? 0 })
    .where(eq(communityGroups.id, groupId));
}

export const communityRoutes = new Hono<AppEnv>();

/* ------------------------------- Groups ------------------------------- */

communityRoutes.get(
  '/groups',
  requirePermission('community:read'),
  validate('query', groupListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [isNull(communityGroups.deletedAt)];
    if (query.type) conditions.push(eq(communityGroups.type, query.type));
    if (query.status) conditions.push(eq(communityGroups.status, query.status));
    if (query.marketId) conditions.push(eq(communityGroups.marketId, query.marketId));
    if (query.merchantId) conditions.push(eq(communityGroups.merchantId, query.merchantId));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(communityGroups.code, term),
          ilike(communityGroups.name, term),
          ilike(communityGroups.description, term),
        ) as SQL,
      );
    }
    const where = and(...conditions);

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: communityGroups.id,
          code: communityGroups.code,
          name: communityGroups.name,
          description: communityGroups.description,
          type: communityGroups.type,
          status: communityGroups.status,
          marketId: communityGroups.marketId,
          marketName: markets.name,
          merchantId: communityGroups.merchantId,
          merchantName: merchants.businessName,
          memberCount: communityGroups.memberCount,
          createdAt: communityGroups.createdAt,
        })
        .from(communityGroups)
        .leftJoin(markets, eq(markets.id, communityGroups.marketId))
        .leftJoin(merchants, eq(merchants.id, communityGroups.merchantId))
        .where(where)
        .orderBy(desc(communityGroups.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(communityGroups).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

communityRoutes.post(
  '/groups',
  requirePermission('community:write'),
  validate('json', groupCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const code = body.code ?? generateCode('COM');
    const [existing] = await db
      .select({ id: communityGroups.id })
      .from(communityGroups)
      .where(and(eq(communityGroups.code, code), isNull(communityGroups.deletedAt)))
      .limit(1);
    if (existing) throw ApiError.conflict('Kode grup komunitas sudah digunakan');

    const [created] = await db
      .insert(communityGroups)
      .values({
        code,
        name: body.name,
        description: body.description ?? null,
        type: body.type,
        status: body.status,
        marketId: body.marketId ?? null,
        merchantId: body.merchantId ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.group.create',
      entityType: 'community_group',
      entityId: created!.id,
      newValues: { code: created!.code, name: created!.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

communityRoutes.get(
  '/groups/:id',
  requirePermission('community:read'),
  async (c) => {
    const group = await getGroup(c.req.param('id'));
    const posts = await db
      .select()
      .from(communityPosts)
      .where(eq(communityPosts.groupId, group.id))
      .orderBy(desc(communityPosts.createdAt))
      .limit(20);
    return ok(c, { ...group, posts });
  },
);

communityRoutes.patch(
  '/groups/:id',
  requirePermission('community:write'),
  validate('json', groupUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const group = await getGroup(c.req.param('id'));
    if (body.code && body.code !== group.code) {
      const [existing] = await db
        .select({ id: communityGroups.id })
        .from(communityGroups)
        .where(and(eq(communityGroups.code, body.code), isNull(communityGroups.deletedAt)))
        .limit(1);
      if (existing) throw ApiError.conflict('Kode grup komunitas sudah digunakan');
    }
    const [updated] = await db
      .update(communityGroups)
      .set(body)
      .where(eq(communityGroups.id, group.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.group.update',
      entityType: 'community_group',
      entityId: group.id,
      oldValues: { code: group.code, status: group.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

communityRoutes.delete(
  '/groups/:id',
  requirePermission('community:manage'),
  async (c) => {
    const user = c.get('user');
    const group = await getGroup(c.req.param('id'));
    await db
      .update(communityGroups)
      .set({ deletedAt: new Date(), status: 'archived' })
      .where(eq(communityGroups.id, group.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.group.delete',
      entityType: 'community_group',
      entityId: group.id,
      oldValues: { code: group.code, name: group.name },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: group.id, deleted: true });
  },
);

/* ------------------------------- Members ------------------------------ */

communityRoutes.get(
  '/members',
  requirePermission('community:read'),
  validate('query', memberListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.groupId) conditions.push(eq(communityMembers.groupId, query.groupId));
    if (query.userId) conditions.push(eq(communityMembers.userId, query.userId));
    if (query.merchantId) conditions.push(eq(communityMembers.merchantId, query.merchantId));
    if (query.role) conditions.push(eq(communityMembers.role, query.role));
    if (query.status) conditions.push(eq(communityMembers.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: communityMembers.id,
          groupId: communityMembers.groupId,
          groupName: communityGroups.name,
          userId: communityMembers.userId,
          userName: users.fullName,
          merchantId: communityMembers.merchantId,
          merchantName: merchants.businessName,
          role: communityMembers.role,
          status: communityMembers.status,
          joinedAt: communityMembers.joinedAt,
        })
        .from(communityMembers)
        .innerJoin(communityGroups, eq(communityGroups.id, communityMembers.groupId))
        .leftJoin(users, eq(users.id, communityMembers.userId))
        .leftJoin(merchants, eq(merchants.id, communityMembers.merchantId))
        .where(where)
        .orderBy(desc(communityMembers.joinedAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(communityMembers).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

communityRoutes.post(
  '/members',
  requirePermission('community:write'),
  validate('json', memberCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    await getGroup(body.groupId);
    if (!body.userId && !body.merchantId) {
      throw ApiError.badRequest('Isi userId atau merchantId untuk anggota komunitas');
    }
    const [created] = await db
      .insert(communityMembers)
      .values({
        groupId: body.groupId,
        userId: body.userId ?? null,
        merchantId: body.merchantId ?? null,
        role: body.role,
        status: body.status,
      })
      .returning();
    await refreshMemberCount(body.groupId);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.member.create',
      entityType: 'community_member',
      entityId: created!.id,
      newValues: { groupId: created!.groupId, role: created!.role },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

communityRoutes.patch(
  '/members/:id',
  requirePermission('community:write'),
  validate('json', memberUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const member = await getMember(c.req.param('id'));
    const [updated] = await db
      .update(communityMembers)
      .set(body)
      .where(eq(communityMembers.id, member.id))
      .returning();
    await refreshMemberCount(member.groupId);

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.member.update',
      entityType: 'community_member',
      entityId: member.id,
      oldValues: { role: member.role, status: member.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

communityRoutes.delete(
  '/members/:id',
  requirePermission('community:manage'),
  async (c) => {
    const user = c.get('user');
    const member = await getMember(c.req.param('id'));
    await db.delete(communityMembers).where(eq(communityMembers.id, member.id));
    await refreshMemberCount(member.groupId);
    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.member.delete',
      entityType: 'community_member',
      entityId: member.id,
      oldValues: { groupId: member.groupId, role: member.role },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: member.id, deleted: true });
  },
);

/* -------------------------------- Posts ------------------------------- */

communityRoutes.get(
  '/posts',
  requirePermission('community:read'),
  validate('query', postListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.groupId) conditions.push(eq(communityPosts.groupId, query.groupId));
    if (query.type) conditions.push(eq(communityPosts.type, query.type));
    if (query.status) conditions.push(eq(communityPosts.status, query.status));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(ilike(communityPosts.title, term), ilike(communityPosts.content, term)) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: communityPosts.id,
          groupId: communityPosts.groupId,
          groupName: communityGroups.name,
          authorUserId: communityPosts.authorUserId,
          authorName: users.fullName,
          type: communityPosts.type,
          status: communityPosts.status,
          title: communityPosts.title,
          content: communityPosts.content,
          isPinned: communityPosts.isPinned,
          publishedAt: communityPosts.publishedAt,
          createdAt: communityPosts.createdAt,
        })
        .from(communityPosts)
        .innerJoin(communityGroups, eq(communityGroups.id, communityPosts.groupId))
        .leftJoin(users, eq(users.id, communityPosts.authorUserId))
        .where(where)
        .orderBy(desc(communityPosts.isPinned), desc(communityPosts.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(communityPosts).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

communityRoutes.post(
  '/posts',
  requirePermission('community:write'),
  validate('json', postCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    await getGroup(body.groupId);
    const [created] = await db
      .insert(communityPosts)
      .values({
        groupId: body.groupId,
        authorUserId: body.authorUserId ?? user.id,
        type: body.type,
        status: body.status,
        title: body.title,
        content: body.content ?? null,
        isPinned: body.isPinned,
        publishedAt: body.status === 'published' ? new Date() : null,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.post.create',
      entityType: 'community_post',
      entityId: created!.id,
      newValues: { title: created!.title, groupId: created!.groupId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

communityRoutes.patch(
  '/posts/:id',
  requirePermission('community:write'),
  validate('json', postUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const post = await getPost(c.req.param('id'));
    const [updated] = await db
      .update(communityPosts)
      .set({
        ...body,
        publishedAt:
          body.status === 'published' && !post.publishedAt ? new Date() : post.publishedAt,
      })
      .where(eq(communityPosts.id, post.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.post.update',
      entityType: 'community_post',
      entityId: post.id,
      oldValues: { status: post.status, title: post.title },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

communityRoutes.delete(
  '/posts/:id',
  requirePermission('community:manage'),
  async (c) => {
    const user = c.get('user');
    const post = await getPost(c.req.param('id'));
    await db.delete(communityPosts).where(eq(communityPosts.id, post.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.post.delete',
      entityType: 'community_post',
      entityId: post.id,
      oldValues: { title: post.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: post.id, deleted: true });
  },
);

/* ------------------------------ Comments ------------------------------ */

communityRoutes.get(
  '/comments',
  requirePermission('community:read'),
  validate('query', commentListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.postId) conditions.push(eq(communityComments.postId, query.postId));
    if (query.status) conditions.push(eq(communityComments.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: communityComments.id,
          postId: communityComments.postId,
          postTitle: communityPosts.title,
          authorUserId: communityComments.authorUserId,
          authorName: users.fullName,
          parentId: communityComments.parentId,
          content: communityComments.content,
          status: communityComments.status,
          createdAt: communityComments.createdAt,
        })
        .from(communityComments)
        .innerJoin(communityPosts, eq(communityPosts.id, communityComments.postId))
        .leftJoin(users, eq(users.id, communityComments.authorUserId))
        .where(where)
        .orderBy(asc(communityComments.createdAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(communityComments).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

communityRoutes.post(
  '/comments',
  requirePermission('community:write'),
  validate('json', commentCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    await getPost(body.postId);
    if (body.parentId) {
      const parent = await getComment(body.parentId);
      if (parent.postId !== body.postId) {
        throw ApiError.badRequest('Komentar induk berasal dari postingan berbeda');
      }
    }
    const [created] = await db
      .insert(communityComments)
      .values({
        postId: body.postId,
        authorUserId: body.authorUserId ?? user.id,
        parentId: body.parentId ?? null,
        content: body.content,
        status: body.status,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.comment.create',
      entityType: 'community_comment',
      entityId: created!.id,
      newValues: { postId: created!.postId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

communityRoutes.patch(
  '/comments/:id',
  requirePermission('community:write'),
  validate('json', commentUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const comment = await getComment(c.req.param('id'));
    const [updated] = await db
      .update(communityComments)
      .set(body)
      .where(eq(communityComments.id, comment.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.comment.update',
      entityType: 'community_comment',
      entityId: comment.id,
      oldValues: { status: comment.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

communityRoutes.delete(
  '/comments/:id',
  requirePermission('community:manage'),
  async (c) => {
    const user = c.get('user');
    const comment = await getComment(c.req.param('id'));
    await db.delete(communityComments).where(eq(communityComments.id, comment.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.comment.delete',
      entityType: 'community_comment',
      entityId: comment.id,
      oldValues: { postId: comment.postId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: comment.id, deleted: true });
  },
);

/* -------------------------------- Events ------------------------------ */

communityRoutes.get(
  '/events',
  requirePermission('community:read'),
  validate('query', eventListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];
    if (query.groupId) conditions.push(eq(communityEvents.groupId, query.groupId));
    if (query.merchantId) conditions.push(eq(communityEvents.merchantId, query.merchantId));
    if (query.type) conditions.push(eq(communityEvents.eventType, query.type));
    if (query.status) conditions.push(eq(communityEvents.status, query.status));
    if (query.dateFrom) conditions.push(gte(communityEvents.startsAt, query.dateFrom));
    if (query.search) {
      const term = `%${query.search}%`;
      conditions.push(
        or(
          ilike(communityEvents.title, term),
          ilike(communityEvents.description, term),
          ilike(communityEvents.location, term),
        ) as SQL,
      );
    }
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: communityEvents.id,
          groupId: communityEvents.groupId,
          groupName: communityGroups.name,
          merchantId: communityEvents.merchantId,
          merchantName: merchants.businessName,
          title: communityEvents.title,
          description: communityEvents.description,
          eventType: communityEvents.eventType,
          status: communityEvents.status,
          startsAt: communityEvents.startsAt,
          endsAt: communityEvents.endsAt,
          location: communityEvents.location,
          isOnline: communityEvents.isOnline,
          capacity: communityEvents.capacity,
          createdAt: communityEvents.createdAt,
        })
        .from(communityEvents)
        .leftJoin(communityGroups, eq(communityGroups.id, communityEvents.groupId))
        .leftJoin(merchants, eq(merchants.id, communityEvents.merchantId))
        .where(where)
        .orderBy(desc(communityEvents.startsAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db.select({ total: count() }).from(communityEvents).where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

communityRoutes.post(
  '/events',
  requirePermission('community:write'),
  validate('json', eventCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    if (body.endsAt && body.endsAt < body.startsAt) {
      throw ApiError.badRequest('Waktu selesai tidak boleh sebelum waktu mulai');
    }
    if (body.groupId) await getGroup(body.groupId);
    const [created] = await db
      .insert(communityEvents)
      .values({
        groupId: body.groupId ?? null,
        merchantId: body.merchantId ?? null,
        title: body.title,
        description: body.description ?? null,
        eventType: body.eventType,
        status: body.status,
        startsAt: body.startsAt,
        endsAt: body.endsAt ?? null,
        location: body.location ?? null,
        isOnline: body.isOnline,
        capacity: body.capacity ?? null,
        createdBy: user.id,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.event.create',
      entityType: 'community_event',
      entityId: created!.id,
      newValues: { title: created!.title, startsAt: created!.startsAt },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

communityRoutes.get(
  '/events/:id',
  requirePermission('community:read'),
  async (c) => {
    const event = await getEvent(c.req.param('id'));
    const registrations = await db
      .select()
      .from(eventRegistrations)
      .where(eq(eventRegistrations.eventId, event.id))
      .limit(100);
    return ok(c, { ...event, registrations });
  },
);

communityRoutes.patch(
  '/events/:id',
  requirePermission('community:write'),
  validate('json', eventUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const event = await getEvent(c.req.param('id'));
    if (body.endsAt && body.endsAt < (body.startsAt ?? event.startsAt)) {
      throw ApiError.badRequest('Waktu selesai tidak boleh sebelum waktu mulai');
    }
    const [updated] = await db
      .update(communityEvents)
      .set(body)
      .where(eq(communityEvents.id, event.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.event.update',
      entityType: 'community_event',
      entityId: event.id,
      oldValues: { status: event.status, title: event.title },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

communityRoutes.delete(
  '/events/:id',
  requirePermission('community:manage'),
  async (c) => {
    const user = c.get('user');
    const event = await getEvent(c.req.param('id'));
    await db.delete(communityEvents).where(eq(communityEvents.id, event.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.event.delete',
      entityType: 'community_event',
      entityId: event.id,
      oldValues: { title: event.title },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: event.id, deleted: true });
  },
);

/* ----------------------------- Registrations -------------------------- */

communityRoutes.get(
  '/registrations',
  requirePermission('community:read'),
  validate('query', registrationListSchema),
  async (c) => {
    const query = c.req.valid('query');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const pagination = getPagination(query);
    const conditions: SQL[] = [];

    const scope = engagementScopeCondition(
      user,
      permissions,
      eventRegistrations.merchantId,
    );
    if (scope) conditions.push(scope);
    if (query.eventId) conditions.push(eq(eventRegistrations.eventId, query.eventId));
    if (query.merchantId) conditions.push(eq(eventRegistrations.merchantId, query.merchantId));
    if (query.userId) conditions.push(eq(eventRegistrations.userId, query.userId));
    if (query.status) conditions.push(eq(eventRegistrations.status, query.status));
    const where = conditions.length ? and(...conditions) : undefined;

    const [rows, [totalRow]] = await Promise.all([
      db
        .select({
          id: eventRegistrations.id,
          eventId: eventRegistrations.eventId,
          eventTitle: communityEvents.title,
          userId: eventRegistrations.userId,
          userName: users.fullName,
          merchantId: eventRegistrations.merchantId,
          merchantName: merchants.businessName,
          status: eventRegistrations.status,
          registeredAt: eventRegistrations.registeredAt,
        })
        .from(eventRegistrations)
        .innerJoin(communityEvents, eq(communityEvents.id, eventRegistrations.eventId))
        .leftJoin(users, eq(users.id, eventRegistrations.userId))
        .leftJoin(merchants, eq(merchants.id, eventRegistrations.merchantId))
        .where(where)
        .orderBy(desc(eventRegistrations.registeredAt))
        .limit(pagination.limit)
        .offset(pagination.offset),
      db
        .select({ total: count() })
        .from(eventRegistrations)
        .innerJoin(communityEvents, eq(communityEvents.id, eventRegistrations.eventId))
        .where(where),
    ]);
    return paginated(c, rows, totalRow?.total ?? 0, pagination);
  },
);

communityRoutes.post(
  '/registrations',
  requirePermission('community:write'),
  validate('json', registrationCreateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    await getEvent(body.eventId);
    if (!body.userId && !body.merchantId) {
      throw ApiError.badRequest('Isi userId atau merchantId untuk pendaftaran');
    }
    if (body.merchantId) {
      await assertEngagementAccess(body.merchantId, user, permissions, { manage: true });
      const [existing] = await db
        .select({ id: eventRegistrations.id })
        .from(eventRegistrations)
        .where(
          and(
            eq(eventRegistrations.eventId, body.eventId),
            eq(eventRegistrations.merchantId, body.merchantId),
          ),
        )
        .limit(1);
      if (existing) throw ApiError.conflict('Merchant sudah terdaftar pada acara ini');
    }
    if (body.userId) {
      const [existingUser] = await db
        .select({ id: eventRegistrations.id })
        .from(eventRegistrations)
        .where(
          and(
            eq(eventRegistrations.eventId, body.eventId),
            eq(eventRegistrations.userId, body.userId),
          ),
        )
        .limit(1);
      if (existingUser) throw ApiError.conflict('Pengguna sudah terdaftar pada acara ini');
    }
    const [created] = await db
      .insert(eventRegistrations)
      .values({
        eventId: body.eventId,
        userId: body.userId ?? null,
        merchantId: body.merchantId ?? null,
        status: body.status,
      })
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.registration.create',
      entityType: 'event_registration',
      entityId: created!.id,
      newValues: { eventId: created!.eventId, status: created!.status },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, created!, 201);
  },
);

communityRoutes.patch(
  '/registrations/:id',
  requirePermission('community:write'),
  validate('json', registrationUpdateSchema),
  async (c) => {
    const body = c.req.valid('json');
    const user = c.get('user');
    const permissions = c.get('permissions');
    const registration = await getRegistration(c.req.param('id'), user, permissions);
    const [updated] = await db
      .update(eventRegistrations)
      .set(body)
      .where(eq(eventRegistrations.id, registration.id))
      .returning();

    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.registration.update',
      entityType: 'event_registration',
      entityId: registration.id,
      oldValues: { status: registration.status },
      newValues: body,
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, updated!);
  },
);

communityRoutes.delete(
  '/registrations/:id',
  requirePermission('community:manage'),
  async (c) => {
    const user = c.get('user');
    const permissions = c.get('permissions');
    const registration = await getRegistration(c.req.param('id'), user, permissions);
    await db
      .delete(eventRegistrations)
      .where(eq(eventRegistrations.id, registration.id));
    await writeAuditLog({
      actorUserId: user.id,
      action: 'community.registration.delete',
      entityType: 'event_registration',
      entityId: registration.id,
      oldValues: { eventId: registration.eventId },
      ipAddress: getClientIp(c),
      userAgent: c.req.header('user-agent') ?? null,
    });
    return ok(c, { id: registration.id, deleted: true });
  },
);
