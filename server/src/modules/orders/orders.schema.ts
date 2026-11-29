import { z } from 'zod';

const orderStatusSchema = z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']);

export const orderListQuerySchema = z.object({
  status: orderStatusSchema.optional(),
});

export const statusUpdateSchema = z.object({
  status: orderStatusSchema,
});

export type OrderStatus = z.infer<typeof orderStatusSchema>;
