import { pool } from '../../db/pool.ts';
import type { CartItemInput } from './carts.schema.ts';
import type { Cart, CartItem, CartItemWithVariant, CartVariant } from './carts.types.ts';

export const cartsRepository = {
  async findOrCreateCartByUserId(userId: number): Promise<Cart> {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');
      await client.query('INSERT INTO carts (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING', [userId]);

      const { rows } = await client.query<Cart>('SELECT * FROM carts WHERE user_id = $1', [userId]);

      await client.query('COMMIT');

      const cart = rows[0];

      if (!cart) {
        throw new Error(`No cart found for user ${userId} right after creating it`);
      }

      return cart;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  async findCartItemsByCartId(cartId: number): Promise<CartItemWithVariant[]> {
    const { rows } = await pool.query<CartItemWithVariant>(
      `SELECT cart_items.*, products.id AS product_id, products.name AS product_name, products.price,
              variants.size, variants.color, variants.stock_quantity
       FROM cart_items
       JOIN variants ON variants.id = cart_items.variant_id
       JOIN products ON products.id = variants.product_id
       WHERE cart_items.cart_id = $1
       ORDER BY cart_items.id`,
      [cartId],
    );

    return rows;
  },

  async findVariantById(variantId: number): Promise<CartVariant | undefined> {
    const { rows } = await pool.query<CartVariant>('SELECT id, stock_quantity FROM variants WHERE id = $1', [
      variantId,
    ]);

    return rows[0];
  },

  async upsertCartItems(cartId: number, items: CartItemInput[]): Promise<void> {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      for (const item of items) {
        await client.query(
          `INSERT INTO cart_items (cart_id, variant_id, quantity)
           VALUES ($1, $2, $3)
           ON CONFLICT (cart_id, variant_id)
           DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity`,
          [cartId, item.variant_id, item.quantity],
        );
      }

      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  async findCartItemInCart(cartId: number, cartItemId: number): Promise<CartItem | undefined> {
    const { rows } = await pool.query<CartItem>('SELECT * FROM cart_items WHERE id = $1 AND cart_id = $2', [
      cartItemId,
      cartId,
    ]);

    return rows[0];
  },

  async updateCartItemQuantity(cartItemId: number, quantity: number): Promise<CartItem | undefined> {
    const { rows } = await pool.query<CartItem>('UPDATE cart_items SET quantity = $1 WHERE id = $2 RETURNING *', [
      quantity,
      cartItemId,
    ]);

    return rows[0];
  },

  async deleteCartItemFromCart(cartId: number, cartItemId: number): Promise<boolean> {
    const { rowCount } = await pool.query('DELETE FROM cart_items WHERE id = $1 AND cart_id = $2', [
      cartItemId,
      cartId,
    ]);

    return rowCount === 1;
  },
};
