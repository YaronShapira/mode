import type { Request, Response } from 'express';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { z } from 'zod';
import { HttpError } from '../http-error.ts';
import { errorHandler } from './error-handler.ts';

const request = { method: 'GET', originalUrl: '/api/products/1' } as Request;

function sendError(error: unknown) {
  const response = { status: vi.fn(), json: vi.fn() };
  response.status.mockReturnValue(response);

  errorHandler(error, request, response as unknown as Response, vi.fn());

  return response;
}

describe('errorHandler', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('answers with the status and message of an HttpError', () => {
    const response = sendError(new HttpError(404, 'Product not found'));

    expect(response.status).toHaveBeenCalledWith(404);
    expect(response.json).toHaveBeenCalledWith({ error: { message: 'Product not found' } });
  });

  it('answers 400 when zod validation fails', () => {
    const validationError = new z.ZodError([
      { code: 'invalid_type', expected: 'number', path: ['price'], message: 'Price must be a number', input: 'free' },
    ]);

    const response = sendError(validationError);

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({ error: { message: z.prettifyError(validationError) } });
  });

  it('answers 400 when the body is not valid JSON', () => {
    const response = sendError({ type: 'entity.parse.failed' });

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({ error: { message: 'Request body is not valid JSON' } });
  });

  it('answers 409 when a unique value already exists', () => {
    const response = sendError({ code: '23505' });

    expect(response.status).toHaveBeenCalledWith(409);
    expect(response.json).toHaveBeenCalledWith({ error: { message: 'This record already exists' } });
  });

  it('answers 400 when a related record does not exist', () => {
    const response = sendError({ code: '23503' });

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({ error: { message: 'A related record does not exist' } });
  });

  it('answers 400 when a number is too big for its column', () => {
    const response = sendError({ code: '22003' });

    expect(response.status).toHaveBeenCalledWith(400);
    expect(response.json).toHaveBeenCalledWith({ error: { message: 'A number is out of range' } });
  });

  it('answers 500 and logs any other error', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const unexpectedError = new Error('boom');

    const response = sendError(unexpectedError);

    expect(response.status).toHaveBeenCalledWith(500);
    expect(response.json).toHaveBeenCalledWith({ error: { message: 'Internal server error' } });
    expect(console.error).toHaveBeenCalledWith('Unhandled error on GET /api/products/1', unexpectedError);
  });
});
