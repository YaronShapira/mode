import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { productsRepository } from './products.repository.ts';
import type { CreateProductInput, UpdateProductInput } from './products.schema.ts';
import { productsService } from './products.service.ts';
import type { Product, Variant } from './products.types.ts';

const product: Product = {
  id: 1,
  category_id: 3,
  name: 'Cotton T-shirt',
  description: null,
  price: 79,
  gender: 'unisex',
  image_url: null,
  is_active: true,
  created_at: new Date('2026-11-01'),
};

const variant: Variant = { id: 10, product_id: 1, size: 'M', color: 'white', stock_quantity: 8 };

describe('productsService', () => {
  beforeEach(() => {
    vi.spyOn(console, 'info').mockReturnValue(undefined);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getActiveProducts', () => {
    it('returns the products the repository finds for the query', async () => {
      const foundProducts = [{ ...product, total_stock: 8 }];

      vi.spyOn(productsRepository, 'findActiveProducts').mockResolvedValue(foundProducts);

      const activeProducts = await productsService.getActiveProducts({ search: 'shirt' });

      expect(activeProducts).toEqual(foundProducts);
      expect(productsRepository.findActiveProducts).toHaveBeenCalledWith({ search: 'shirt' });
    });
  });

  describe('getActiveProductById', () => {
    it('returns the product with its variants', async () => {
      vi.spyOn(productsRepository, 'findActiveProductById').mockResolvedValue(product);
      vi.spyOn(productsRepository, 'findVariantsByProductId').mockResolvedValue([variant]);

      const productWithVariants = await productsService.getActiveProductById(1);

      expect(productWithVariants).toEqual({ ...product, variants: [variant] });
      expect(productsRepository.findActiveProductById).toHaveBeenCalledWith(1);
      expect(productsRepository.findVariantsByProductId).toHaveBeenCalledWith(1);
    });

    it('throws 404 when the product does not exist or is hidden', async () => {
      vi.spyOn(productsRepository, 'findActiveProductById').mockResolvedValue(undefined);

      await expect(productsService.getActiveProductById(99)).rejects.toMatchObject({
        status: 404,
        message: 'Product not found',
      });
    });
  });

  describe('getAllProducts', () => {
    it('returns every product, hidden ones included', async () => {
      const hiddenProduct = { ...product, id: 2, is_active: false };

      vi.spyOn(productsRepository, 'findAllProducts').mockResolvedValue([product, hiddenProduct]);

      const allProducts = await productsService.getAllProducts();

      expect(allProducts).toEqual([product, hiddenProduct]);
    });
  });

  describe('createProduct', () => {
    it('creates the product with its variants and logs it', async () => {
      const input: CreateProductInput = {
        category_id: 3,
        name: 'Cotton T-shirt',
        description: null,
        price: 79,
        gender: 'unisex',
        image_url: null,
        variants: [{ size: 'M', color: 'white', stock_quantity: 8 }],
      };

      vi.spyOn(productsRepository, 'insertProductWithVariants').mockResolvedValue({ ...product, variants: [variant] });

      const createdProduct = await productsService.createProduct(input);

      expect(createdProduct.variants).toEqual([variant]);
      expect(productsRepository.insertProductWithVariants).toHaveBeenCalledWith(input);
      expect(console.info).toHaveBeenCalledWith('Product 1 created with 1 variants');
    });
  });

  describe('updateProduct', () => {
    const input: UpdateProductInput = {
      category_id: 3,
      name: 'Cotton T-shirt',
      description: null,
      price: 69,
      gender: 'unisex',
      image_url: null,
      is_active: true,
    };

    it('returns the updated product', async () => {
      vi.spyOn(productsRepository, 'updateProduct').mockResolvedValue({ ...product, price: 69 });

      const updatedProduct = await productsService.updateProduct(1, input);

      expect(updatedProduct.price).toBe(69);
      expect(productsRepository.updateProduct).toHaveBeenCalledWith(1, input);
    });

    it('throws 404 when the product does not exist', async () => {
      vi.spyOn(productsRepository, 'updateProduct').mockResolvedValue(undefined);

      await expect(productsService.updateProduct(99, input)).rejects.toMatchObject({ status: 404 });
    });
  });

  describe('deactivateProduct', () => {
    it('hides the product and logs it', async () => {
      vi.spyOn(productsRepository, 'deactivateProduct').mockResolvedValue(true);

      await productsService.deactivateProduct(1);

      expect(productsRepository.deactivateProduct).toHaveBeenCalledWith(1);
      expect(console.info).toHaveBeenCalledWith('Product 1 removed from the catalog');
    });

    it('throws 404 and logs nothing when the product does not exist', async () => {
      vi.spyOn(productsRepository, 'deactivateProduct').mockResolvedValue(false);

      await expect(productsService.deactivateProduct(99)).rejects.toMatchObject({ status: 404 });
      expect(console.info).not.toHaveBeenCalled();
    });
  });

  describe('updateVariantStock', () => {
    it('returns the variant with its new stock and logs it', async () => {
      vi.spyOn(productsRepository, 'updateVariantStock').mockResolvedValue({ ...variant, stock_quantity: 3 });

      const updatedVariant = await productsService.updateVariantStock(1, 10, 3);

      expect(updatedVariant.stock_quantity).toBe(3);
      expect(productsRepository.updateVariantStock).toHaveBeenCalledWith(1, 10, 3);
      expect(console.info).toHaveBeenCalledWith('Variant 10 stock set to 3');
    });

    it('throws 404 and logs nothing when the variant does not belong to the product', async () => {
      vi.spyOn(productsRepository, 'updateVariantStock').mockResolvedValue(undefined);

      await expect(productsService.updateVariantStock(2, 10, 3)).rejects.toMatchObject({
        status: 404,
        message: 'Variant not found',
      });
      expect(console.info).not.toHaveBeenCalled();
    });
  });
});
