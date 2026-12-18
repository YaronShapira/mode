import { healthRepository } from './health.repository.ts';

export const healthService = {
  async isDatabaseReachable(): Promise<boolean> {
    try {
      await healthRepository.pingDatabase();

      return true;
    } catch {
      return false;
    }
  },
};
