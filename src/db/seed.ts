import { eq, sql } from 'drizzle-orm';
import { client, db } from './index';
import {
  merchantCategories,
  organizationTypes,
  paymentMethods,
  paymentProviders,
  permissions as permissionsTable,
  rolePermissions,
  roles,
  salesChannels,
  userRoles,
  users,
} from './schema';
import { hashPassword } from '../lib/crypto';

interface PermissionSeed {
  code: string;
  name: string;
  module: string;
}

const PERMISSIONS: PermissionSeed[] = [
  { code: '*', name: 'All permissions', module: 'system' },
  { code: 'user:read', name: 'View users', module: 'identity' },
  { code: 'user:write', name: 'Manage users', module: 'identity' },
  { code: 'role:manage', name: 'Manage roles & permissions', module: 'identity' },
  { code: 'organization:read', name: 'View organizations', module: 'organization' },
  { code: 'organization:write', name: 'Manage organizations', module: 'organization' },
  {
    code: 'organization:member:manage',
    name: 'Manage organization members',
    module: 'organization',
  },
  { code: 'market:read', name: 'View markets', module: 'market' },
  { code: 'market:write', name: 'Manage markets, zones, blocks, units', module: 'market' },
  { code: 'occupancy:manage', name: 'Manage unit occupancy', module: 'market' },
  { code: 'merchant:read', name: 'View merchants', module: 'merchant' },
  { code: 'merchant:write', name: 'Manage merchants & stores', module: 'merchant' },
  { code: 'merchant:verify', name: 'Verify merchants', module: 'merchant' },
  { code: 'store:read', name: 'View stores', module: 'merchant' },
  { code: 'store:write', name: 'Manage stores', module: 'merchant' },
  { code: 'catalog:read', name: 'View products & catalog', module: 'catalog' },
  { code: 'catalog:write', name: 'Manage own merchant products & catalogs', module: 'catalog' },
  { code: 'catalog:manage', name: 'Manage global categories, brands, units, attributes', module: 'catalog' },
  { code: 'commerce:read', name: 'View storefronts, carts, and checkout', module: 'commerce' },
  { code: 'commerce:write', name: 'Manage own storefronts, carts, and checkout', module: 'commerce' },
  { code: 'commerce:manage', name: 'Manage sales channels and commerce settings', module: 'commerce' },
  { code: 'payment:read', name: 'View payments and refunds', module: 'payment' },
  { code: 'payment:write', name: 'Create payments and manage refunds/settlements', module: 'payment' },
  {
    code: 'payment:manage',
    name: 'Manage payment providers, methods, and reconciliation',
    module: 'payment',
  },
  { code: 'pos:read', name: 'View POS terminals, shifts, and transactions', module: 'pos' },
  {
    code: 'pos:write',
    name: 'Operate POS shifts and create transactions',
    module: 'pos',
  },
  {
    code: 'pos:manage',
    name: 'Manage POS terminals, registers, and synchronization',
    module: 'pos',
  },
  {
    code: 'inventory:read',
    name: 'View warehouses, stock balances, movements, and batches',
    module: 'inventory',
  },
  {
    code: 'inventory:write',
    name: 'Record stock movements, adjustments, and stock counts',
    module: 'inventory',
  },
  {
    code: 'inventory:manage',
    name: 'Manage warehouses, locations, inventory items, and batches',
    module: 'inventory',
  },
  {
    code: 'supply_chain:read',
    name: 'View suppliers, procurement documents, and fulfillment tasks',
    module: 'supply_chain',
  },
  {
    code: 'supply_chain:write',
    name: 'Create purchase requests, orders, receipts, and fulfillment tasks',
    module: 'supply_chain',
  },
  {
    code: 'supply_chain:manage',
    name: 'Approve procurement, manage suppliers, and warehouse fulfillment',
    module: 'supply_chain',
  },
  {
    code: 'marketing:read',
    name: 'View campaigns, promotions, coupons, and advertisements',
    module: 'marketing',
  },
  {
    code: 'marketing:write',
    name: 'Create and update campaigns, promotions, coupons, and advertisements',
    module: 'marketing',
  },
  {
    code: 'marketing:manage',
    name: 'Manage marketing lifecycle, redemptions, and performance data',
    module: 'marketing',
  },
  {
    code: 'crm:read',
    name: 'View customers, groups, segments, loyalty, interactions, and complaints',
    module: 'crm',
  },
  {
    code: 'crm:write',
    name: 'Create and update CRM records and loyalty transactions',
    module: 'crm',
  },
  {
    code: 'crm:manage',
    name: 'Manage customer lifecycle, loyalty status, and complaint closure',
    module: 'crm',
  },
  {
    code: 'business:read',
    name: 'View business profiles, performance periods, KPIs, and reports',
    module: 'business',
  },
  {
    code: 'business:write',
    name: 'Create and update business profiles, KPIs, targets, and reports',
    module: 'business',
  },
  {
    code: 'business:manage',
    name: 'Verify, archive, and manage business performance data',
    module: 'business',
  },
  {
    code: 'funding:read',
    name: 'View proposals, funding opportunities, applications, and financing',
    module: 'funding',
  },
  {
    code: 'funding:write',
    name: 'Create proposals, applications, disbursements, and repayments',
    module: 'funding',
  },
  {
    code: 'funding:manage',
    name: 'Review funding applications, close financing, and assess risk',
    module: 'funding',
  },
  {
    code: 'integration:read',
    name: 'View integration providers, connections, clients, webhooks, and logs',
    module: 'integration',
  },
  {
    code: 'integration:write',
    name: 'Create and update integrations, API clients, endpoints, and webhooks',
    module: 'integration',
  },
  {
    code: 'integration:manage',
    name: 'Delete integrations and manage API credentials',
    module: 'integration',
  },
  {
    code: 'notification:read',
    name: 'View notification templates, messages, delivery logs, and preferences',
    module: 'notification',
  },
  {
    code: 'notification:write',
    name: 'Create notification templates, messages, and preferences',
    module: 'notification',
  },
  {
    code: 'notification:manage',
    name: 'Delete notification assets and manage communication settings',
    module: 'notification',
  },
  {
    code: 'config:read',
    name: 'View platform settings, reference data, and feature flags',
    module: 'config',
  },
  {
    code: 'config:write',
    name: 'Create and update platform configuration',
    module: 'config',
  },
  {
    code: 'config:manage',
    name: 'Delete configuration and manage platform parameters',
    module: 'config',
  },
  {
    code: 'ai:read',
    name: 'View AI models, sessions, recommendations, forecasts, and usage',
    module: 'ai',
  },
  {
    code: 'ai:write',
    name: 'Use AI services and create sessions, requests, and forecasts',
    module: 'ai',
  },
  {
    code: 'ai:manage',
    name: 'Manage AI models and delete AI records',
    module: 'ai',
  },
  {
    code: 'analytics:read',
    name: 'View data sources, ETL jobs, data marts, reports, and snapshots',
    module: 'analytics',
  },
  {
    code: 'analytics:write',
    name: 'Run ETL jobs, refresh data marts, and execute reports',
    module: 'analytics',
  },
  {
    code: 'analytics:manage',
    name: 'Manage data warehouse assets and delete analytics records',
    module: 'analytics',
  },
  {
    code: 'governance:read',
    name: 'View data classifications, consents, access policies, retention, and incidents',
    module: 'governance',
  },
  {
    code: 'governance:write',
    name: 'Create and update governance policies, consents, incidents, and privacy requests',
    module: 'governance',
  },
  {
    code: 'governance:manage',
    name: 'Delete governance records and manage data protection settings',
    module: 'governance',
  },
  { code: 'audit:read', name: 'View audit logs', module: 'governance' },
  {
    code: 'logistics:read',
    name: 'View logistics providers, zones, drivers, vehicles, and shipments',
    module: 'logistics',
  },
  {
    code: 'logistics:write',
    name: 'Create shipments, assign drivers, and record tracking events',
    module: 'logistics',
  },
  {
    code: 'logistics:manage',
    name: 'Delete logistics records and manage delivery settings',
    module: 'logistics',
  },
  {
    code: 'wholesale:read',
    name: 'View supplier catalogs, price lists, documents, and wholesale orders',
    module: 'wholesale',
  },
  {
    code: 'wholesale:write',
    name: 'Create supplier catalog entries, price lists, wholesale customers, and orders',
    module: 'wholesale',
  },
  {
    code: 'wholesale:manage',
    name: 'Delete wholesale records and manage supplier master data',
    module: 'wholesale',
  },
  {
    code: 'service:read',
    name: 'View service categories, providers, listings, requests, and contracts',
    module: 'service',
  },
  {
    code: 'service:write',
    name: 'Manage service listings, requests, quotes, contracts, and reviews',
    module: 'service',
  },
  {
    code: 'service:manage',
    name: 'Delete service records and manage marketplace categories',
    module: 'service',
  },
  {
    code: 'intelligence:read',
    name: 'View market dashboards, metrics, insights, reports, and predictions',
    module: 'intelligence',
  },
  {
    code: 'intelligence:write',
    name: 'Create dashboards, snapshots, insights, reports, and predictions',
    module: 'intelligence',
  },
  {
    code: 'intelligence:manage',
    name: 'Delete intelligence records and manage metric definitions',
    module: 'intelligence',
  },
  {
    code: 'cross_commerce:read',
    name: 'View bundles, affiliate programs, links, conversions, and payouts',
    module: 'cross_commerce',
  },
  {
    code: 'cross_commerce:write',
    name: 'Create bundles, affiliate programs, links, conversions, and payouts',
    module: 'cross_commerce',
  },
  {
    code: 'cross_commerce:manage',
    name: 'Delete cross-merchant records and manage affiliate assets',
    module: 'cross_commerce',
  },
  {
    code: 'community:read',
    name: 'View community groups, members, posts, comments, events, and registrations',
    module: 'community',
  },
  {
    code: 'community:write',
    name: 'Create community posts, events, members, and registrations',
    module: 'community',
  },
  {
    code: 'community:manage',
    name: 'Delete community records and moderate content',
    module: 'community',
  },
  {
    code: 'government:read',
    name: 'View agencies, programs, applications, regulatory reports, and licenses',
    module: 'government',
  },
  {
    code: 'government:write',
    name: 'Create programs, applications, reports, and business licenses',
    module: 'government',
  },
  {
    code: 'government:manage',
    name: 'Delete government records and manage agency data',
    module: 'government',
  },
];

const MEMBER_PERMISSIONS = [
  'market:read',
  'merchant:read',
  'merchant:write',
  'store:read',
  'store:write',
  'catalog:read',
  'catalog:write',
  'commerce:read',
  'commerce:write',
  'payment:read',
  'payment:write',
  'pos:read',
  'pos:write',
  'pos:manage',
  'inventory:read',
  'inventory:write',
  'inventory:manage',
  'supply_chain:read',
  'supply_chain:write',
  'supply_chain:manage',
  'logistics:read',
  'logistics:write',
  'logistics:manage',
  'wholesale:read',
  'wholesale:write',
  'wholesale:manage',
  'service:read',
  'service:write',
  'service:manage',
  'intelligence:read',
  'intelligence:write',
  'intelligence:manage',
  'cross_commerce:read',
  'cross_commerce:write',
  'cross_commerce:manage',
  'community:read',
  'community:write',
  'community:manage',
  'government:read',
  'government:write',
  'government:manage',
  'marketing:read',
  'marketing:write',
  'marketing:manage',
  'crm:read',
  'crm:write',
  'crm:manage',
  'business:read',
  'business:write',
  'business:manage',
  'funding:read',
  'funding:write',
  'funding:manage',
  'notification:read',
  'notification:write',
  'ai:read',
  'ai:write',
  'organization:read',
  'organization:write',
  'organization:member:manage',
];

const ROLE_SEEDS: Array<{ code: string; name: string; description: string; permissions: string[] }> = [
  {
    code: 'platform_admin',
    name: 'Platform Administrator',
    description: 'Akses penuh ke seluruh platform',
    permissions: ['*'],
  },
  {
    code: 'market_admin',
    name: 'Market Administrator',
    description: 'Mengelola pasar, okupansi, dan verifikasi pedagang',
    permissions: [
      'market:read',
      'market:write',
      'occupancy:manage',
      'merchant:read',
      'merchant:verify',
      'store:read',
      'catalog:read',
      'catalog:manage',
      'commerce:read',
      'commerce:manage',
      'payment:read',
      'pos:read',
      'inventory:read',
      'supply_chain:read',
      'logistics:read',
      'wholesale:read',
      'service:read',
      'intelligence:read',
      'cross_commerce:read',
      'community:read',
      'government:read',
      'marketing:read',
      'crm:read',
      'business:read',
      'funding:read',
      'integration:read',
      'notification:read',
      'config:read',
      'ai:read',
      'analytics:read',
      'governance:read',
      'organization:read',
      'audit:read',
    ],
  },
  {
    code: 'member',
    name: 'Member',
    description: 'Pengguna terdaftar; dapat membuat organisasi dan merchant',
    permissions: MEMBER_PERMISSIONS,
  },
];

const ORG_TYPES = [
  { code: 'market_operator', name: 'Market Operator', description: 'Pengelola pasar' },
  { code: 'merchant', name: 'Merchant', description: 'Pelaku usaha / pedagang' },
  { code: 'cooperative', name: 'Cooperative', description: 'Koperasi / paguyuban' },
  { code: 'government', name: 'Government', description: 'Instansi pemerintah' },
  { code: 'service_provider', name: 'Service Provider', description: 'Penyedia jasa pendukung' },
];

const MERCHANT_CATEGORIES = [
  { code: 'food_beverage', name: 'Makanan & Minuman' },
  { code: 'fashion', name: 'Fashion & Pakaian' },
  { code: 'electronics', name: 'Elektronik' },
  { code: 'grocery', name: 'Sembako & Kelontong' },
  { code: 'services', name: 'Jasa' },
  { code: 'handicraft', name: 'Kerajinan' },
  { code: 'health_beauty', name: 'Kesehatan & Kecantikan' },
  { code: 'other', name: 'Lainnya' },
];

const PAYMENT_PROVIDERS = [
  {
    code: 'simulator',
    name: 'Simulator Gateway',
    type: 'gateway' as const,
    description:
      'Gateway pembayaran lokal untuk pengembangan. Konfirmasi pembayaran dilakukan melalui endpoint simulasi.',
    sortOrder: 0,
  },
];

const PAYMENT_METHODS = [
  {
    providerCode: 'simulator',
    code: 'qris',
    name: 'QRIS',
    type: 'qris' as const,
    description: 'Pembayaran QRIS melalui aplikasi bank atau e-wallet.',
    feeFlat: '0',
    feePercent: '0.70',
    sortOrder: 0,
  },
  {
    providerCode: 'simulator',
    code: 'ewallet',
    name: 'E-Wallet',
    type: 'ewallet' as const,
    description: 'GoPay, OVO, DANA, ShopeePay, dan e-wallet lain.',
    feeFlat: '0',
    feePercent: '1.50',
    sortOrder: 10,
  },
  {
    providerCode: 'simulator',
    code: 'bank_transfer',
    name: 'Transfer Bank',
    type: 'bank_transfer' as const,
    description: 'Transfer manual ke rekening merchant dengan verifikasi admin.',
    feeFlat: '0',
    feePercent: '0',
    sortOrder: 20,
  },
  {
    providerCode: 'simulator',
    code: 'virtual_account',
    name: 'Virtual Account',
    type: 'virtual_account' as const,
    description: 'Nomor virtual account per pembayaran.',
    feeFlat: '4000',
    feePercent: '0',
    sortOrder: 30,
  },
  {
    providerCode: 'simulator',
    code: 'cash',
    name: 'Tunai',
    type: 'cash' as const,
    description: 'Pembayaran tunai di toko atau titik serah.',
    feeFlat: '0',
    feePercent: '0',
    sortOrder: 40,
  },
];

const SALES_CHANNELS = [
  {
    code: 'web',
    name: 'Website Marketara',
    type: 'web' as const,
    description: 'Storefront publik yang disajikan langsung oleh Marketara',
    sortOrder: 0,
  },
  {
    code: 'marketplace',
    name: 'Marketplace',
    type: 'marketplace' as const,
    description: 'Kanal marketplace eksternal',
    sortOrder: 10,
  },
  {
    code: 'social',
    name: 'Social Commerce',
    type: 'social' as const,
    description: 'Kanal sosial media dan chat commerce',
    sortOrder: 20,
  },
  {
    code: 'pos',
    name: 'Point of Sale',
    type: 'pos' as const,
    description: 'Kanal penjualan offline/POS',
    sortOrder: 30,
  },
];

async function main() {
  console.log('Seeding reference data...');

  await db
    .insert(organizationTypes)
    .values(ORG_TYPES)
    .onConflictDoNothing({ target: organizationTypes.code });

  await db
    .insert(merchantCategories)
    .values(MERCHANT_CATEGORIES)
    .onConflictDoNothing({ target: merchantCategories.code });

  await db
    .insert(salesChannels)
    .values(SALES_CHANNELS)
    .onConflictDoUpdate({
      target: salesChannels.code,
      set: {
        name: sql`excluded.name`,
        type: sql`excluded.type`,
        description: sql`excluded.description`,
        sortOrder: sql`excluded.sort_order`,
      },
    });

  await db
    .insert(paymentProviders)
    .values(PAYMENT_PROVIDERS)
    .onConflictDoUpdate({
      target: paymentProviders.code,
      set: {
        name: sql`excluded.name`,
        type: sql`excluded.type`,
        description: sql`excluded.description`,
        sortOrder: sql`excluded.sort_order`,
      },
    });

  const providerRows = await db.select().from(paymentProviders);
  const providerIdByCode = new Map(providerRows.map((row) => [row.code, row.id]));
  for (const method of PAYMENT_METHODS) {
    const providerId = providerIdByCode.get(method.providerCode);
    if (!providerId) continue;
    await db
      .insert(paymentMethods)
      .values({
        providerId,
        code: method.code,
        name: method.name,
        type: method.type,
        description: method.description,
        feeFlat: method.feeFlat,
        feePercent: method.feePercent,
        sortOrder: method.sortOrder,
      })
      .onConflictDoUpdate({
        target: [paymentMethods.providerId, paymentMethods.code],
        set: {
          name: sql`excluded.name`,
          type: sql`excluded.type`,
          description: sql`excluded.description`,
          feeFlat: sql`excluded.fee_flat`,
          feePercent: sql`excluded.fee_percent`,
          sortOrder: sql`excluded.sort_order`,
        },
      });
  }

  await db
    .insert(permissionsTable)
    .values(PERMISSIONS)
    .onConflictDoNothing({ target: permissionsTable.code });

  const permissionRows = await db.select().from(permissionsTable);
  const permissionIdByCode = new Map(permissionRows.map((row) => [row.code, row.id]));

  for (const seed of ROLE_SEEDS) {
    const [role] = await db
      .insert(roles)
      .values({
        code: seed.code,
        name: seed.name,
        description: seed.description,
        isSystem: true,
      })
      .onConflictDoUpdate({
        target: roles.code,
        set: { name: seed.name, description: seed.description, isSystem: true },
      })
      .returning();
    if (!role) continue;

    for (const code of seed.permissions) {
      const permissionId = permissionIdByCode.get(code);
      if (!permissionId) {
        console.warn(`Permission not found: ${code}`);
        continue;
      }
      await db
        .insert(rolePermissions)
        .values({ roleId: role.id, permissionId })
        .onConflictDoNothing();
    }
  }

  const adminEmail = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (adminEmail && adminPassword) {
    const adminName = process.env.SEED_ADMIN_NAME ?? 'Platform Admin';
    let admin = await db.query.users.findFirst({ where: eq(users.email, adminEmail) });

    if (!admin) {
      const [created] = await db
        .insert(users)
        .values({
          email: adminEmail,
          fullName: adminName,
          passwordHash: await hashPassword(adminPassword),
          status: 'active',
        })
        .returning();
      admin = created;
      console.log(`Seed admin created: ${adminEmail}`);
    } else {
      console.log(`Seed admin already exists: ${adminEmail}`);
    }

    if (admin) {
      const adminRole = await db.query.roles.findFirst({
        where: eq(roles.code, 'platform_admin'),
        columns: { id: true },
      });
      if (adminRole) {
        await db
          .insert(userRoles)
          .values({ userId: admin.id, roleId: adminRole.id })
          .onConflictDoNothing();
      }
    }
  } else {
    console.log('SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD not set, skipping admin creation.');
  }

  console.log('Seed completed.');
}

try {
  await main();
} finally {
  await client.end();
}
