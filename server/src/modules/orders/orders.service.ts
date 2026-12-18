import { HttpError } from '../../http-error.ts';
import { ordersRepository } from './orders.repository.ts';
import type { OrderStatus } from './orders.schema.ts';
import type { Order, OrderWithCustomer, OrderWithItems } from './orders.types.ts';

export const ordersService = {
  async getAllOrders(status: OrderStatus | undefined): Promise<OrderWithCustomer[]> {
    return ordersRepository.findAllOrders(status);
  },

  async getOrderById(orderId: number): Promise<OrderWithItems> {
    const order = await ordersRepository.findOrderById(orderId);

    if (!order) {
      throw new HttpError(404, 'Order not found');
    }

    const items = await ordersRepository.findItemsByOrderId(orderId);

    return { ...order, items };
  },

  async updateOrderStatus(orderId: number, status: OrderStatus): Promise<Order> {
    const order = await ordersRepository.updateOrderStatus(orderId, status);

    if (!order) {
      throw new HttpError(404, 'Order not found');
    }

    console.info(`Order ${orderId} status changed to ${status}`);

    return order;
  },
};
