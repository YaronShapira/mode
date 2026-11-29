import type { OrderStatus } from './orders.schema.ts';

export interface Order {
  id: number;
  user_id: number;
  coupon_id: number | null;
  status: OrderStatus;
  subtotal: number;
  discount_amount: number;
  total_amount: number;
  shipping_address: string;
  shipping_city: string | null;
  postal_code: string | null;
  phone: string | null;
  created_at: Date;
}

export interface OrderWithCustomer extends Order {
  customer_name: string;
  customer_email: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  variant_id: number;
  product_name: string;
  size: string;
  color: string;
  quantity: number;
  unit_price: number;
}

export interface OrderWithItems extends Order {
  items: OrderItem[];
}
