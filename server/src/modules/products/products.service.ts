import { HttpError } from '../../http-error.ts';
import { productsRepository } from './products.repository.ts';
import type { CreateProductInput, ProductListQuery, UpdateProductInput } from './products.schema.ts';
import type { Product, ProductWithStock, ProductWithVariants, Variant } from './products.types.ts';

export const productsService = {
  async getActiveProducts(query: ProductListQuery): Promise<ProductWithStock[]> {
    return productsRepository.findActiveProducts(query);
  },

  async getActiveProductById(productId: number): Promise<ProductWithVariants> {
    const product = await productsRepository.findActiveProductById(productId);

    if (!product) {
      throw new HttpError(404, 'Product not found');
    }

    const variants = await productsRepository.findVariantsByProductId(productId);

    return { ...product, variants };
  },

  async getAllProducts(): Promise<Product[]> {
    return productsRepository.findAllProducts();
  },

  async createProduct(input: CreateProductInput): Promise<ProductWithVariants> {
    const product = await productsRepository.insertProductWithVariants(input);

    console.info(`Product ${product.id} created with ${product.variants.length} variants`);

    return product;
  },

  async updateProduct(productId: number, input: UpdateProductInput): Promise<Product> {
    const product = await productsRepository.updateProduct(productId, input);

    if (!product) {
      throw new HttpError(404, 'Product not found');
    }

    return product;
  },

  async deactivateProduct(productId: number): Promise<void> {
    const isDeactivated = await productsRepository.deactivateProduct(productId);

    if (!isDeactivated) {
      throw new HttpError(404, 'Product not found');
    }

    console.info(`Product ${productId} removed from the catalog`);
  },

  async updateVariantStock(productId: number, variantId: number, stockQuantity: number): Promise<Variant> {
    const variant = await productsRepository.updateVariantStock(productId, variantId, stockQuantity);

    if (!variant) {
      throw new HttpError(404, 'Variant not found');
    }

    console.info(`Variant ${variantId} stock set to ${stockQuantity}`);

    return variant;
  },
};
