import { pool } from '../../db/pool.ts';
import type { OrderStatus } from './orders.schema.ts';
import type { Order, OrderItem, OrderWithCustomer } from './orders.types.ts';

export const ordersRepository = {
  async findAllOrders(status: OrderStatus | undefined): Promise<OrderWithCustomer[]> {
    const { rows } = await pool.query<OrderWithCustomer>(
      `SELECT orders.*, users.full_name AS customer_name, users.email AS customer_email
       FROM orders
       JOIN users ON users.id = orders.user_id
       WHERE $1::order_status IS NULL OR orders.status = $1
       ORDER BY orders.created_at DESC, orders.id DESC`,
      [status ?? null],
    );

    return rows;
  },

  async findOrderById(orderId: number): Promise<Order | undefined> {
    const { rows } = await pool.query<Order>('SELECT * FROM orders WHERE id = $1', [orderId]);

    return rows[0];
  },

  async findItemsByOrderId(orderId: number): Promise<OrderItem[]> {
    const { rows } = await pool.query<OrderItem>('SELECT * FROM order_items WHERE order_id = $1 ORDER BY id', [
      orderId,
    ]);

    return rows;
  },

  async updateOrderStatus(orderId: number, status: OrderStatus): Promise<Order | undefined> {
    const { rows } = await pool.query<Order>('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [
      status,
      orderId,
    ]);

    return rows[0];
  },
};
