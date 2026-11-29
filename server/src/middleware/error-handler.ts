import type { ErrorRequestHandler } from 'express';
import { HttpError } from '../http-error.ts';

export const errorHandler: ErrorRequestHandler = (error, request, response, _next) => {
  if (error instanceof HttpError) {
    response.status(error.status).json({ error: { message: error.message } });
    return;
  }

  if (error.type === 'entity.parse.failed') {
    response.status(400).json({ error: { message: 'Request body is not valid JSON' } });
    return;
  }

  console.error(`Unhandled error on ${request.method} ${request.originalUrl}`, error);
  response.status(500).json({ error: { message: 'Internal server error' } });
};
