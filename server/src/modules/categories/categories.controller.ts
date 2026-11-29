import type { Request, Response } from 'express';
import { categoriesService } from './categories.service.ts';

export const categoriesController = {
  async listCategories(request: Request, response: Response) {
    const categories = await categoriesService.getAllCategories();

    response.json(categories);
  },
};
