import type { Request, Response } from 'express';
import { idSchema } from '../../id-schema.ts';
import { orderListQuerySchema, statusUpdateSchema } from './orders.schema.ts';
import { ordersService } from './orders.service.ts';

export const ordersController = {
  async getOrder(request: Request, response: Response) {
    const orderId = idSchema.parse(request.params.id);
    const order = await ordersService.getOrderById(orderId);

    response.json(order);
  },

  async listAllOrders(request: Request, response: Response) {
    const { status } = orderListQuerySchema.parse(request.query);
    const orders = await ordersService.getAllOrders(status);

    response.json(orders);
  },

  async updateOrderStatus(request: Request, response: Response) {
    const orderId = idSchema.parse(request.params.id);
    const { status } = statusUpdateSchema.parse(request.body);
    const order = await ordersService.updateOrderStatus(orderId, status);

    response.json(order);
  },
};
