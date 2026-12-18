import { afterEach, describe, expect, it, vi } from 'vitest';
import { categoriesRepository } from './categories.repository.ts';
import { categoriesService } from './categories.service.ts';

describe('categoriesService', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getAllCategories', () => {
    it('returns every category', async () => {
      const foundCategories = [{ id: 1, name: 'Shirts', description: null }];

      vi.spyOn(categoriesRepository, 'findAllCategories').mockResolvedValue(foundCategories);

      const categories = await categoriesService.getAllCategories();

      expect(categories).toEqual(foundCategories);
    });
  });
});
