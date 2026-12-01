import { Hono } from 'hono';
import type { AppEnv } from '../../lib/app-env';
import { requireAuth } from '../../middleware/auth';
import { crossAffiliateRoutes } from './affiliates';
import { crossBundleRoutes } from './bundles';

export const crossCommerceRoutesIndex = new Hono<AppEnv>();

crossCommerceRoutesIndex.use('*', requireAuth);
crossCommerceRoutesIndex.route('/', crossBundleRoutes);
crossCommerceRoutesIndex.route('/', crossAffiliateRoutes);
