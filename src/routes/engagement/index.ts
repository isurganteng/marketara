import { Hono } from 'hono';
import type { AppEnv } from '../../lib/app-env';
import { requireAuth } from '../../middleware/auth';
import { communityRoutes } from './community';
import { governmentRoutes } from './government';

export const engagementRoutesIndex = new Hono<AppEnv>();

engagementRoutesIndex.use('*', requireAuth);
engagementRoutesIndex.route('/', communityRoutes);
engagementRoutesIndex.route('/', governmentRoutes);
