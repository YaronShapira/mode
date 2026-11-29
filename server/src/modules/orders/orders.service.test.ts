import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ordersRepository } from './orders.repository.ts';
import { ordersService } from './orders.service.ts';
import type { Order, OrderItem } from './orders.types.ts';

const order: Order = {
  id: 1,
  user_id: 7,
  coupon_id: null,
  status: 'pending',
  subtotal: 158,
  discount_amount: 0,
  total_amount: 158,
  shipping_address: 'Main St 1',
  shipping_city: null,
  postal_code: null,
  phone: null,
  created_at: new Date('2026-11-01'),
};

const orderItem: OrderItem = {
  id: 5,
  order_id: 1,
  variant_id: 10,
  product_name: 'Cotton T-shirt',
  size: 'M',
  color: 'white',
  quantity: 2,
  unit_price: 79,
};

describe('ordersService', () => {
  beforeEach(() => {
    vi.spyOn(console, 'info').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getAllOrders', () => {
    it('returns the orders for the given status', async () => {
      const foundOrders = [{ ...order, customer_name: 'Test Buyer', customer_email: 'buyer@example.com' }];
      vi.spyOn(ordersRepository, 'findAllOrders').mockResolvedValue(foundOrders);

      const pendingOrders = await ordersService.getAllOrders('pending');

      expect(pendingOrders).toEqual(foundOrders);
      expect(ordersRepository.findAllOrders).toHaveBeenCalledWith('pending');
    });
  });

  describe('getOrderById', () => {
    it('returns the order with its items', async () => {
      vi.spyOn(ordersRepository, 'findOrderById').mockResolvedValue(order);
      vi.spyOn(ordersRepository, 'findItemsByOrderId').mockResolvedValue([orderItem]);

      const orderWithItems = await ordersService.getOrderById(1);

      expect(orderWithItems).toEqual({ ...order, items: [orderItem] });
      expect(ordersRepository.findOrderById).toHaveBeenCalledWith(1);
      expect(ordersRepository.findItemsByOrderId).toHaveBeenCalledWith(1);
    });

    it('throws 404 when the order does not exist', async () => {
      vi.spyOn(ordersRepository, 'findOrderById').mockResolvedValue(undefined);

      await expect(ordersService.getOrderById(99)).rejects.toMatchObject({
        status: 404,
        message: 'Order not found',
      });
    });
  });

  describe('updateOrderStatus', () => {
    it('returns the order with its new status and logs it', async () => {
      vi.spyOn(ordersRepository, 'updateOrderStatus').mockResolvedValue({ ...order, status: 'shipped' });

      const updatedOrder = await ordersService.updateOrderStatus(1, 'shipped');

      expect(updatedOrder.status).toBe('shipped');
      expect(ordersRepository.updateOrderStatus).toHaveBeenCalledWith(1, 'shipped');
      expect(console.info).toHaveBeenCalledWith('Order 1 status changed to shipped');
    });

    it('throws 404 and logs nothing when the order does not exist', async () => {
      vi.spyOn(ordersRepository, 'updateOrderStatus').mockResolvedValue(undefined);

      await expect(ordersService.updateOrderStatus(99, 'shipped')).rejects.toMatchObject({ status: 404 });
      expect(console.info).not.toHaveBeenCalled();
    });
  });
});
