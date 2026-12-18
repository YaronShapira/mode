import { HttpError } from '../../http-error.ts';
import { cartsRepository } from './carts.repository.ts';
import type { CartItemInput } from './carts.schema.ts';
import type { CartItem, CartQuote, CartWithItems } from './carts.types.ts';

async function getCartWithItems(userId: number): Promise<CartWithItems> {
  const cart = await cartsRepository.findOrCreateCartByUserId(userId);
  const items = await cartsRepository.findCartItemsByCartId(cart.id);

  return { ...cart, items };
}

export const cartsService = {
  async getCart(userId: number): Promise<CartWithItems> {
    return getCartWithItems(userId);
  },

  async addCartItems(userId: number, items: CartItemInput[]): Promise<CartWithItems> {
    const cart = await getCartWithItems(userId);

    for (const item of items) {
      const variant = await cartsRepository.findVariantById(item.variant_id);

      if (!variant) {
        throw new HttpError(404, `Variant ${item.variant_id} not found`);
      }

      const existingItem = cart.items.find(cartItem => cartItem.variant_id === item.variant_id);
      const requestedQuantity = (existingItem?.quantity ?? 0) + item.quantity;

      if (requestedQuantity > variant.stock_quantity) {
        throw new HttpError(409, `Only ${variant.stock_quantity} units of variant ${item.variant_id} are in stock`);
      }
    }

    await cartsRepository.upsertCartItems(cart.id, items);

    console.info(`Cart ${cart.id} received ${items.length} items`);

    return getCartWithItems(userId);
  },

  async updateCartItemQuantity(userId: number, cartItemId: number, quantity: number): Promise<CartItem> {
    const cart = await cartsRepository.findOrCreateCartByUserId(userId);
    const cartItem = await cartsRepository.findCartItemInCart(cart.id, cartItemId);

    if (!cartItem) {
      throw new HttpError(404, 'Cart item not found');
    }

    const variant = await cartsRepository.findVariantById(cartItem.variant_id);

    if (!variant) {
      throw new HttpError(404, 'Variant not found');
    }

    if (quantity > variant.stock_quantity) {
      throw new HttpError(409, `Only ${variant.stock_quantity} units of variant ${variant.id} are in stock`);
    }

    const updatedItem = await cartsRepository.updateCartItemQuantity(cartItemId, quantity);

    if (!updatedItem) {
      throw new HttpError(404, 'Cart item not found');
    }

    return updatedItem;
  },

  async removeCartItem(userId: number, cartItemId: number): Promise<void> {
    const cart = await cartsRepository.findOrCreateCartByUserId(userId);
    const isDeleted = await cartsRepository.deleteCartItemFromCart(cart.id, cartItemId);

    if (!isDeleted) {
      throw new HttpError(404, 'Cart item not found');
    }

    console.info(`Cart item ${cartItemId} removed from cart ${cart.id}`);
  },

  async getCartQuote(userId: number): Promise<CartQuote> {
    const cart = await getCartWithItems(userId);

    let subtotalAgorot = 0;

    for (const item of cart.items) {
      subtotalAgorot += Math.round(item.price * 100) * item.quantity;
    }

    return { subtotal: subtotalAgorot / 100 };
  },
};
