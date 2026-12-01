import { Hono } from 'hono';
import type { AppEnv } from '../../lib/app-env';
import { requireAuth } from '../../middleware/auth';
import { intelligenceAnalyticsRoutes } from './analytics';
import { intelligenceDashboardRoutes } from './dashboards';

export const intelligenceRoutesIndex = new Hono<AppEnv>();

intelligenceRoutesIndex.use('*', requireAuth);
intelligenceRoutesIndex.route('/', intelligenceAnalyticsRoutes);
intelligenceRoutesIndex.route('/', intelligenceDashboardRoutes);
