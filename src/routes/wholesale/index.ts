import { Hono } from 'hono';
import type { AppEnv } from '../../lib/app-env';
import { requireAuth } from '../../middleware/auth';
import { wholesaleCustomerRoutes } from './customers';
import { wholesaleOrderRoutes } from './orders';
import { wholesaleSupplierRoutes } from './suppliers';

export const wholesaleRoutesIndex = new Hono<AppEnv>();

wholesaleRoutesIndex.use('*', requireAuth);
wholesaleRoutesIndex.route('/', wholesaleSupplierRoutes);
wholesaleRoutesIndex.route('/', wholesaleCustomerRoutes);
wholesaleRoutesIndex.route('/', wholesaleOrderRoutes);
