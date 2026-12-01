import { Hono } from 'hono';
import type { AppEnv } from '../../lib/app-env';
import { requireAuth } from '../../middleware/auth';
import { serviceCatalogRoutes } from './catalog';
import { serviceRequestRoutes } from './requests';

export const serviceRoutesIndex = new Hono<AppEnv>();

serviceRoutesIndex.use('*', requireAuth);
serviceRoutesIndex.route('/', serviceCatalogRoutes);
serviceRoutesIndex.route('/', serviceRequestRoutes);
