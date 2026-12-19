import { pool } from '../../db/pool.ts';
import type { CreateProductInput, ProductListQuery, UpdateProductInput } from './products.schema.ts';
import type { Product, ProductWithStock, ProductWithVariants, Variant } from './products.types.ts';

export const productsRepository = {
  async findActiveProducts(query: ProductListQuery): Promise<ProductWithStock[]> {
    const { rows } = await pool.query<ProductWithStock>(
      `SELECT products.*, COALESCE(SUM(variants.stock_quantity), 0)::int AS total_stock
       FROM products
       LEFT JOIN variants ON variants.product_id = products.id
       WHERE products.is_active
         AND ($1::text IS NULL OR products.name ILIKE '%' || $1 || '%')
         AND ($2::int IS NULL OR products.category_id = $2)
       GROUP BY products.id
       ORDER BY products.created_at DESC, products.id`,
      [query.search ?? null, query.category_id ?? null],
    );

    return rows;
  },

  async findActiveProductById(productId: number): Promise<Product | undefined> {
    const { rows } = await pool.query<Product>('SELECT * FROM products WHERE id = $1 AND is_active', [productId]);

    return rows[0];
  },

  async findVariantsByProductId(productId: number): Promise<Variant[]> {
    const { rows } = await pool.query<Variant>('SELECT * FROM variants WHERE product_id = $1 ORDER BY id', [productId]);

    return rows;
  },

  async findAllProducts(): Promise<Product[]> {
    const { rows } = await pool.query<Product>('SELECT * FROM products ORDER BY created_at DESC, id');

    return rows;
  },

  async insertProductWithVariants(input: CreateProductInput): Promise<ProductWithVariants> {
    const client = await pool.connect();

    try {
      await client.query('BEGIN');

      const productResult = await client.query<Product>(
        `INSERT INTO products (category_id, name, description, price, gender, image_url)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING *`,
        [input.category_id, input.name, input.description, input.price, input.gender, input.image_url],
      );
      const product = productResult.rows[0];

      if (!product) {
        throw new Error('Inserting the product returned no row');
      }

      const variants: Variant[] = [];

      for (const variant of input.variants) {
        const variantResult = await client.query<Variant>(
          `INSERT INTO variants (product_id, size, color, stock_quantity)
           VALUES ($1, $2, $3, $4)
           RETURNING *`,
          [product.id, variant.size, variant.color, variant.stock_quantity],
        );

        const insertedVariant = variantResult.rows[0];

        if (!insertedVariant) {
          throw new Error(`Inserting a variant for product ${product.id} returned no row`);
        }

        variants.push(insertedVariant);
      }

      await client.query('COMMIT');

      return { ...product, variants };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  async updateProduct(productId: number, input: UpdateProductInput): Promise<Product | undefined> {
    const { rows } = await pool.query<Product>(
      `UPDATE products
       SET category_id = $1, name = $2, description = $3, price = $4, gender = $5, image_url = $6, is_active = $7
       WHERE id = $8
       RETURNING *`,
      [
        input.category_id,
        input.name,
        input.description,
        input.price,
        input.gender,
        input.image_url,
        input.is_active,
        productId,
      ],
    );

    return rows[0];
  },

  async deactivateProduct(productId: number): Promise<boolean> {
    const { rowCount } = await pool.query('UPDATE products SET is_active = false WHERE id = $1', [productId]);

    return rowCount === 1;
  },

  async updateVariantStock(productId: number, variantId: number, stockQuantity: number): Promise<Variant | undefined> {
    const { rows } = await pool.query<Variant>(
      'UPDATE variants SET stock_quantity = $1 WHERE id = $2 AND product_id = $3 RETURNING *',
      [stockQuantity, variantId, productId],
    );

    return rows[0];
  },
};
