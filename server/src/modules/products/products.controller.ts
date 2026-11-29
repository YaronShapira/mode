import type { Request, Response } from 'express';
import { idSchema } from '../../id-schema.ts';
import {
  createProductSchema,
  productListQuerySchema,
  stockUpdateSchema,
  updateProductSchema,
} from './products.schema.ts';
import { productsService } from './products.service.ts';

export const productsController = {
  async listProducts(request: Request, response: Response) {
    const query = productListQuerySchema.parse(request.query);
    const products = await productsService.getActiveProducts(query);

    response.json(products);
  },

  async getProduct(request: Request, response: Response) {
    const productId = idSchema.parse(request.params.id);
    const product = await productsService.getActiveProductById(productId);

    response.json(product);
  },

  async listAllProducts(request: Request, response: Response) {
    const products = await productsService.getAllProducts();

    response.json(products);
  },

  async createProduct(request: Request, response: Response) {
    const input = createProductSchema.parse(request.body);
    const product = await productsService.createProduct(input);

    response.status(201).json(product);
  },

  async updateProduct(request: Request, response: Response) {
    const productId = idSchema.parse(request.params.id);
    const input = updateProductSchema.parse(request.body);
    const product = await productsService.updateProduct(productId, input);

    response.json(product);
  },

  async deleteProduct(request: Request, response: Response) {
    const productId = idSchema.parse(request.params.id);

    await productsService.deactivateProduct(productId);

    response.status(204).end();
  },

  async updateVariantStock(request: Request, response: Response) {
    const productId = idSchema.parse(request.params.id);
    const variantId = idSchema.parse(request.params.variantId);
    const { stock_quantity } = stockUpdateSchema.parse(request.body);
    const variant = await productsService.updateVariantStock(productId, variantId, stock_quantity);

    response.json(variant);
  },
};
