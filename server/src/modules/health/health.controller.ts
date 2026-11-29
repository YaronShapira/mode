import type { Request, Response } from 'express';
import { healthService } from './health.service.ts';

export const healthController = {
  async getHealth(request: Request, response: Response) {
    const isDatabaseUp = await healthService.isDatabaseReachable();

    response.json({ status: 'ok', database: isDatabaseUp ? 'up' : 'down' });
  },
};
