import type { ProductGender } from './products.schema.ts';

export interface Product {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: number;
  gender: ProductGender;
  image_url: string | null;
  is_active: boolean;
  created_at: Date;
}

export interface Variant {
  id: number;
  product_id: number;
  size: string;
  color: string;
  stock_quantity: number;
}

export interface ProductWithStock extends Product {
  total_stock: number;
}

export interface ProductWithVariants extends Product {
  variants: Variant[];
}
