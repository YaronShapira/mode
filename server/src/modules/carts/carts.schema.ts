import { z } from 'zod';

// The customer id comes from a header until the login flow with JWT is built.
export const customerIdSchema = z.coerce.number().int().positive();

const cartItemInputSchema = z.object({
  variant_id: z.number().int().positive(),
  quantity: z.number().int().positive(),
});

export const addCartItemsSchema = z.object({
  items: z.array(cartItemInputSchema).min(1),
});

export const cartItemQuantitySchema = z.object({
  quantity: z.number().int().positive(),
});

export const cartQuoteSchema = z.object({
  coupon_code: z.string().trim().min(1).max(50).optional(),
});

export type CartItemInput = z.infer<typeof cartItemInputSchema>;
