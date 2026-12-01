import { and, eq, inArray, isNull, type SQL } from 'drizzle-orm';
import type { AnyPgColumn } from 'drizzle-orm/pg-core';
import { z } from 'zod';
import { db } from '../../db';
import {
  businessLicenses,
  communityComments,
  communityEvents,
  communityGroups,
  communityMembers,
  communityPosts,
  eventRegistrations,
  governmentAgencies,
  governmentPrograms,
  merchants,
  programApplications,
  regulatoryReports,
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

function accessibleMerchantIds(user: AuthUser, permissions: Set<string>) {
  return db
    .select({ id: merchants.id })
    .from(merchants)
    .where(and(merchantScopeCondition(user, permissions), isNull(merchants.deletedAt)));
}

export function engagementScopeCondition(
  user: AuthUser,
  permissions: Set<string>,
  merchantColumn: AnyPgColumn,
): SQL | undefined {
  if (isPlatformAdmin(permissions)) return undefined;
  return inArray(merchantColumn, accessibleMerchantIds(user, permissions));
}

export function assertEngagementAccess(
  merchantId: string,
  user: AuthUser,
  permissions: Set<string>,
  options: { manage?: boolean } = {},
) {
  return assertMerchantAccess(merchantId, user, permissions, options);
}

async function scopedRecord<TTable extends import('drizzle-orm/pg-core').PgTable>(
  table: TTable,
  idColumn: AnyPgColumn,
  merchantColumn: AnyPgColumn,
  id: string,
  label: string,
  user: AuthUser,
  permissions: Set<string>,
): Promise<TTable['$inferSelect']> {
  const scope = engagementScopeCondition(user, permissions, merchantColumn);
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

export async function getGroup(id: string) {
  const [row] = await db
    .select()
    .from(communityGroups)
    .where(and(eq(communityGroups.id, id), isNull(communityGroups.deletedAt)))
    .limit(1);
  if (!row) throw ApiError.notFound('Grup komunitas tidak ditemukan');
  return row;
}

export async function getMember(id: string) {
  const [row] = await db
    .select()
    .from(communityMembers)
    .where(eq(communityMembers.id, id))
    .limit(1);
  if (!row) throw ApiError.notFound('Anggota komunitas tidak ditemukan');
  return row;
}

export async function getPost(id: string) {
  const [row] = await db
    .select()
    .from(communityPosts)
    .where(eq(communityPosts.id, id))
    .limit(1);
  if (!row) throw ApiError.notFound('Postingan tidak ditemukan');
  return row;
}

export async function getComment(id: string) {
  const [row] = await db
    .select()
    .from(communityComments)
    .where(eq(communityComments.id, id))
    .limit(1);
  if (!row) throw ApiError.notFound('Komentar tidak ditemukan');
  return row;
}

export async function getEvent(id: string) {
  const [row] = await db
    .select()
    .from(communityEvents)
    .where(eq(communityEvents.id, id))
    .limit(1);
  if (!row) throw ApiError.notFound('Acara komunitas tidak ditemukan');
  return row;
}

export async function getRegistration(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  return scopedRecord(
    eventRegistrations,
    eventRegistrations.id,
    eventRegistrations.merchantId,
    id,
    'Pendaftaran acara',
    user,
    permissions,
  );
}

export async function getAgency(id: string) {
  const [row] = await db
    .select()
    .from(governmentAgencies)
    .where(and(eq(governmentAgencies.id, id), isNull(governmentAgencies.deletedAt)))
    .limit(1);
  if (!row) throw ApiError.notFound('Instansi pemerintah tidak ditemukan');
  return row;
}

export async function getProgram(id: string) {
  const [row] = await db
    .select()
    .from(governmentPrograms)
    .where(eq(governmentPrograms.id, id))
    .limit(1);
  if (!row) throw ApiError.notFound('Program pemerintah tidak ditemukan');
  return row;
}

export async function getApplication(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  return scopedRecord(
    programApplications,
    programApplications.id,
    programApplications.merchantId,
    id,
    'Pengajuan program',
    user,
    permissions,
  );
}

export async function getReport(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  return scopedRecord(
    regulatoryReports,
    regulatoryReports.id,
    regulatoryReports.merchantId,
    id,
    'Laporan regulasi',
    user,
    permissions,
  );
}

export async function getLicense(
  id: string,
  user: AuthUser,
  permissions: Set<string>,
) {
  return scopedRecord(
    businessLicenses,
    businessLicenses.id,
    businessLicenses.merchantId,
    id,
    'Perizinan usaha',
    user,
    permissions,
  );
}
