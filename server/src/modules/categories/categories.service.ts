import { categoriesRepository } from './categories.repository.ts';
import type { Category } from './categories.types.ts';

export const categoriesService = {
  async getAllCategories(): Promise<Category[]> {
    return categoriesRepository.findAllCategories();
  },
};
