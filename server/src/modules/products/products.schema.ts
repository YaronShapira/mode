import { z } from 'zod';

const genderSchema = z.enum(['women', 'men', 'unisex']);

export type ProductGender = z.infer<typeof genderSchema>;

export const productListQuerySchema = z.object({
  search: z.string().trim().min(1).optional(),
  category_id: z.coerce.number().int().positive().optional(),
});

const productFieldsSchema = z.object({
  category_id: z.number().int().positive(),
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().max(2000).nullable().default(null),
  price: z.number().min(0),
  gender: genderSchema,
  image_url: z.url().max(500).nullable().default(null),
});

export const createProductSchema = productFieldsSchema.extend({
  variants: z
    .array(
      z.object({
        size: z.string().trim().min(1).max(20),
        color: z.string().trim().min(1).max(50),
        stock_quantity: z.number().int().min(0),
      }),
    )
    .min(1),
});

export const updateProductSchema = productFieldsSchema.extend({
  is_active: z.boolean(),
});

export const stockUpdateSchema = z.object({
  stock_quantity: z.number().int().min(0),
});

export type ProductListQuery = z.infer<typeof productListQuerySchema>;
export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
