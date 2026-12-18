import type { Request, Response } from 'express';
import { idSchema } from '../../id-schema.ts';
import { addCartItemsSchema, cartItemQuantitySchema, cartQuoteSchema, customerIdSchema } from './carts.schema.ts';
import { cartsService } from './carts.service.ts';

export const cartsController = {
  async getCart(request: Request, response: Response) {
    const userId = customerIdSchema.parse(request.header('x-user-id'));
    const cart = await cartsService.getCart(userId);

    response.json(cart);
  },

  async addCartItems(request: Request, response: Response) {
    const userId = customerIdSchema.parse(request.header('x-user-id'));
    const { items } = addCartItemsSchema.parse(request.body);
    const cart = await cartsService.addCartItems(userId, items);

    response.status(201).json(cart);
  },

  async updateCartItem(request: Request, response: Response) {
    const userId = customerIdSchema.parse(request.header('x-user-id'));
    const cartItemId = idSchema.parse(request.params.id);
    const { quantity } = cartItemQuantitySchema.parse(request.body);
    const cartItem = await cartsService.updateCartItemQuantity(userId, cartItemId, quantity);

    response.json(cartItem);
  },

  async removeCartItem(request: Request, response: Response) {
    const userId = customerIdSchema.parse(request.header('x-user-id'));
    const cartItemId = idSchema.parse(request.params.id);

    await cartsService.removeCartItem(userId, cartItemId);

    response.status(204).end();
  },

  async quoteCart(request: Request, response: Response) {
    const userId = customerIdSchema.parse(request.header('x-user-id'));

    cartQuoteSchema.parse(request.body ?? {});
    const quote = await cartsService.getCartQuote(userId);

    response.json(quote);
  },
};
