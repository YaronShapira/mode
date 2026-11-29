import { pool } from '../../db/pool.ts';
import type { Category } from './categories.types.ts';

export const categoriesRepository = {
  async findAllCategories(): Promise<Category[]> {
    const { rows } = await pool.query<Category>('SELECT * FROM categories ORDER BY name');

    return rows;
  },
};
