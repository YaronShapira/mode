import express from 'express';
import { errorHandler } from './middleware/error-handler.ts';
import { healthRouter } from './modules/health/health.routes.ts';

export const app = express();

app.use(express.json());

app.use('/api/health', healthRouter);

app.use(errorHandler);
