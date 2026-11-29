import type { RequestHandler } from 'express';
import { isDatabaseReachable } from './health.service.ts';

export const getHealth: RequestHandler = async (_request, response) => {
  const isDatabaseUp = await isDatabaseReachable();

  response.json({ status: 'ok', database: isDatabaseUp ? 'up' : 'down' });
};
