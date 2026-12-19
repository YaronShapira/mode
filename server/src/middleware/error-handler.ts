import type { ErrorRequestHandler } from 'express';
import { z } from 'zod';
import { HttpError } from '../http-error.ts';

const uniqueViolationCode = '23505';
const foreignKeyViolationCode = '23503';
const numberOutOfRangeCode = '22003';

export const errorHandler: ErrorRequestHandler = (error, request, response, next) => {
  const { type, code } = error as { type?: string; code?: string };

  if (error instanceof HttpError) {
    response.status(error.status).json({ error: { message: error.message } });

    return;
  }

  if (error instanceof z.ZodError) {
    response.status(400).json({ error: { message: z.prettifyError(error) } });

    return;
  }

  if (type === 'entity.parse.failed') {
    response.status(400).json({ error: { message: 'Request body is not valid JSON' } });

    return;
  }

  if (code === uniqueViolationCode) {
    response.status(409).json({ error: { message: 'This record already exists' } });

    return;
  }

  if (code === foreignKeyViolationCode) {
    response.status(400).json({ error: { message: 'A related record does not exist' } });

    return;
  }

  if (code === numberOutOfRangeCode) {
    response.status(400).json({ error: { message: 'A number is out of range' } });

    return;
  }

  console.error(`Unhandled error on ${request.method} ${request.originalUrl}`, error);
  response.status(500).json({ error: { message: 'Internal server error' } });
};
