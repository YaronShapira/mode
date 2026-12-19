import express from 'express';
import helmet from 'helmet';
import { errorHandler } from './middleware/error-handler.ts';
import { requestLogger } from './middleware/request-logger.ts';
import { cartsRouter } from './modules/carts/carts.routes.ts';
import { categoriesRouter } from './modules/categories/categories.routes.ts';
import { healthRouter } from './modules/health/health.routes.ts';
import { adminOrdersRouter, ordersRouter } from './modules/orders/orders.routes.ts';
import { adminProductsRouter, productsRouter } from './modules/products/products.routes.ts';

export const app = express();

app.use(helmet());
app.use(requestLogger);

app.use(express.json());

app.use('/api/health', healthRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/products', productsRouter);
app.use('/api/cart', cartsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/admin/products', adminProductsRouter);
app.use('/api/admin/orders', adminOrdersRouter);

app.use(errorHandler);
