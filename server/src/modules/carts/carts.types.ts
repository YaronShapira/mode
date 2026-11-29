export interface Cart {
  id: number;
  user_id: number;
  updated_at: Date;
}

export interface CartItem {
  id: number;
  cart_id: number;
  variant_id: number;
  quantity: number;
}

export interface CartItemWithVariant extends CartItem {
  product_id: number;
  product_name: string;
  size: string;
  color: string;
  price: number;
  stock_quantity: number;
}

export interface CartVariant {
  id: number;
  stock_quantity: number;
}

export interface CartWithItems extends Cart {
  items: CartItemWithVariant[];
}

export interface CartQuote {
  subtotal: number;
}
