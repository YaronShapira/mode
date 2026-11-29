import { Router } from 'express';
import { productsController } from './products.controller.ts';

export const productsRouter = Router();

productsRouter.get('/', productsController.listProducts);
productsRouter.get('/:id', productsController.getProduct);

export const adminProductsRouter = Router();

adminProductsRouter.get('/', productsController.listAllProducts);
adminProductsRouter.post('/', productsController.createProduct);
adminProductsRouter.put('/:id', productsController.updateProduct);
adminProductsRouter.delete('/:id', productsController.deleteProduct);
adminProductsRouter.patch('/:id/variants/:variantId', productsController.updateVariantStock);
