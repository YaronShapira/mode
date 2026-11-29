import { Router } from 'express';
import { cartsController } from './carts.controller.ts';

export const cartsRouter = Router();

cartsRouter.get('/', cartsController.getCart);
cartsRouter.post('/items', cartsController.addCartItems);
cartsRouter.patch('/items/:id', cartsController.updateCartItem);
cartsRouter.delete('/items/:id', cartsController.removeCartItem);
cartsRouter.post('/quote', cartsController.quoteCart);
