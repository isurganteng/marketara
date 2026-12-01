import { Hono } from 'hono';
import type { AppEnv } from '../../lib/app-env';
import { requireAuth } from '../../middleware/auth';
import { logisticsDriverRoutes } from './drivers';
import { logisticsProviderRoutes } from './providers';
import { logisticsShipmentRoutes } from './shipments';

export const logisticsRoutesIndex = new Hono<AppEnv>();

logisticsRoutesIndex.use('*', requireAuth);
logisticsRoutesIndex.route('/', logisticsProviderRoutes);
logisticsRoutesIndex.route('/', logisticsDriverRoutes);
logisticsRoutesIndex.route('/', logisticsShipmentRoutes);
