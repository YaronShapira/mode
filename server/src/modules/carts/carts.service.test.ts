import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cartsRepository } from './carts.repository.ts';
import { cartsService } from './carts.service.ts';
import type { Cart, CartItem, CartItemWithVariant } from './carts.types.ts';

const cart: Cart = { id: 3, user_id: 7, updated_at: new Date('2026-11-20') };

const cartItem: CartItemWithVariant = {
  id: 21,
  cart_id: 3,
  variant_id: 10,
  quantity: 2,
  product_id: 4,
  product_name: 'Cotton T-shirt',
  size: 'M',
  color: 'white',
  price: 79,
  stock_quantity: 5,
};

describe('cartsService', () => {
  beforeEach(() => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getCart', () => {
    it('returns the cart of the customer with its items', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemsByCartId').mockResolvedValue([cartItem]);

      const customerCart = await cartsService.getCart(7);

      expect(customerCart).toEqual({ ...cart, items: [cartItem] });
      expect(cartsRepository.findOrCreateCartByUserId).toHaveBeenCalledWith(7);
      expect(cartsRepository.findCartItemsByCartId).toHaveBeenCalledWith(3);
    });
  });

  describe('addCartItems', () => {
    const items = [{ variant_id: 10, quantity: 2 }];

    it('adds the items and returns the cart with them', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemsByCartId').mockResolvedValueOnce([]).mockResolvedValueOnce([cartItem]);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue({ id: 10, stock_quantity: 5 });
      vi.spyOn(cartsRepository, 'upsertCartItems').mockResolvedValue(undefined);

      const customerCart = await cartsService.addCartItems(7, items);

      expect(customerCart.items).toEqual([cartItem]);
      expect(cartsRepository.upsertCartItems).toHaveBeenCalledWith(3, items);
      expect(console.info).toHaveBeenCalledWith('Cart 3 received 1 items');
    });

    it('counts the units already in the cart against the stock', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemsByCartId').mockResolvedValue([cartItem]);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue({ id: 10, stock_quantity: 5 });
      vi.spyOn(cartsRepository, 'upsertCartItems').mockResolvedValue(undefined);

      await expect(cartsService.addCartItems(7, [{ variant_id: 10, quantity: 4 }])).rejects.toMatchObject({
        status: 409,
        message: 'Only 5 units of variant 10 are in stock',
      });
      expect(cartsRepository.upsertCartItems).not.toHaveBeenCalled();
      expect(console.info).not.toHaveBeenCalled();
    });

    it('throws 404 and logs nothing when the variant does not exist', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemsByCartId').mockResolvedValue([]);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue(undefined);

      await expect(cartsService.addCartItems(7, [{ variant_id: 99, quantity: 1 }])).rejects.toMatchObject({
        status: 404,
        message: 'Variant 99 not found',
      });
      expect(console.info).not.toHaveBeenCalled();
    });
  });

  describe('updateCartItemQuantity', () => {
    const storedItem: CartItem = { id: 21, cart_id: 3, variant_id: 10, quantity: 2 };

    it('returns the item with its new quantity', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemInCart').mockResolvedValue(storedItem);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue({ id: 10, stock_quantity: 5 });
      vi.spyOn(cartsRepository, 'updateCartItemQuantity').mockResolvedValue({ ...storedItem, quantity: 4 });

      const updatedItem = await cartsService.updateCartItemQuantity(7, 21, 4);

      expect(updatedItem.quantity).toBe(4);
      expect(cartsRepository.findCartItemInCart).toHaveBeenCalledWith(3, 21);
      expect(cartsRepository.updateCartItemQuantity).toHaveBeenCalledWith(21, 4);
    });

    it('throws 404 and logs nothing when the item is not in the customer cart', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemInCart').mockResolvedValue(undefined);

      await expect(cartsService.updateCartItemQuantity(7, 21, 4)).rejects.toMatchObject({
        status: 404,
        message: 'Cart item not found',
      });
      expect(console.info).not.toHaveBeenCalled();
    });

    it('throws 409 when the new quantity is more than the stock', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemInCart').mockResolvedValue(storedItem);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue({ id: 10, stock_quantity: 5 });
      vi.spyOn(cartsRepository, 'updateCartItemQuantity').mockResolvedValue(undefined);

      await expect(cartsService.updateCartItemQuantity(7, 21, 9)).rejects.toMatchObject({ status: 409 });
      expect(cartsRepository.updateCartItemQuantity).not.toHaveBeenCalled();
    });

    it('throws 404 when the variant of the item is gone', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemInCart').mockResolvedValue(storedItem);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue(undefined);

      await expect(cartsService.updateCartItemQuantity(7, 21, 4)).rejects.toMatchObject({
        status: 404,
        message: 'Variant not found',
      });
    });

    it('throws 404 when the item is gone before the update', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemInCart').mockResolvedValue(storedItem);
      vi.spyOn(cartsRepository, 'findVariantById').mockResolvedValue({ id: 10, stock_quantity: 5 });
      vi.spyOn(cartsRepository, 'updateCartItemQuantity').mockResolvedValue(undefined);

      await expect(cartsService.updateCartItemQuantity(7, 21, 4)).rejects.toMatchObject({
        status: 404,
        message: 'Cart item not found',
      });
    });
  });

  describe('removeCartItem', () => {
    it('removes the item and logs it', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'deleteCartItemFromCart').mockResolvedValue(true);

      await cartsService.removeCartItem(7, 21);

      expect(cartsRepository.deleteCartItemFromCart).toHaveBeenCalledWith(3, 21);
      expect(console.info).toHaveBeenCalledWith('Cart item 21 removed from cart 3');
    });

    it('throws 404 and logs nothing when the item is not in the customer cart', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'deleteCartItemFromCart').mockResolvedValue(false);

      await expect(cartsService.removeCartItem(7, 21)).rejects.toMatchObject({ status: 404 });
      expect(console.info).not.toHaveBeenCalled();
    });
  });

  describe('getCartQuote', () => {
    it('returns the subtotal in shekels without floating point errors', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemsByCartId').mockResolvedValue([
        cartItem,
        { ...cartItem, id: 22, variant_id: 12, quantity: 1, price: 189.9 },
      ]);

      const quote = await cartsService.getCartQuote(7);

      expect(quote).toEqual({ subtotal: 347.9 });
    });

    it('returns a subtotal of 0 when the cart is empty', async () => {
      vi.spyOn(cartsRepository, 'findOrCreateCartByUserId').mockResolvedValue(cart);
      vi.spyOn(cartsRepository, 'findCartItemsByCartId').mockResolvedValue([]);

      const quote = await cartsService.getCartQuote(7);

      expect(quote).toEqual({ subtotal: 0 });
    });
  });
});
