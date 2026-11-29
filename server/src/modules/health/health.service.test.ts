import { afterEach, describe, expect, it, vi } from 'vitest';
import { healthRepository } from './health.repository.ts';
import { healthService } from './health.service.ts';

describe('healthService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('isDatabaseReachable', () => {
    it('returns true when the database answers', async () => {
      vi.spyOn(healthRepository, 'pingDatabase').mockResolvedValue();

      const isReachable = await healthService.isDatabaseReachable();

      expect(isReachable).toBe(true);
    });

    it('returns false when the database does not answer', async () => {
      vi.spyOn(healthRepository, 'pingDatabase').mockRejectedValue(new Error('connection refused'));

      const isReachable = await healthService.isDatabaseReachable();

      expect(isReachable).toBe(false);
    });
  });
});
