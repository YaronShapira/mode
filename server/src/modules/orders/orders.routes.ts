import { Router } from 'express';
import { ordersController } from './orders.controller.ts';

export const ordersRouter = Router();

ordersRouter.get('/:id', ordersController.getOrder);

export const adminOrdersRouter = Router();

adminOrdersRouter.get('/', ordersController.listAllOrders);
adminOrdersRouter.patch('/:id/status', ordersController.updateOrderStatus);
