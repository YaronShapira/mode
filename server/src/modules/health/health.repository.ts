import { pool } from '../../db/pool.ts';

export const healthRepository = {
  async pingDatabase(): Promise<void> {
    await pool.query('SELECT 1');
  },
};
