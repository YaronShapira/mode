import { EventEmitter } from 'node:events';
import type { Request, Response } from 'express';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { requestLogger } from './request-logger.ts';

describe('requestLogger', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('logs the method, path, status and duration once the response finishes', () => {
    vi.spyOn(console, 'info').mockReturnValue(undefined);
    vi.spyOn(performance, 'now').mockReturnValueOnce(1000).mockReturnValueOnce(1042.4);

    const request = { method: 'GET', originalUrl: '/api/products?search=shirt' } as Request;
    const response = Object.assign(new EventEmitter(), { statusCode: 200 }) as unknown as Response;
    const next = vi.fn();

    requestLogger(request, response, next);

    expect(next).toHaveBeenCalledOnce();
    expect(console.info).not.toHaveBeenCalled();

    response.emit('finish');

    expect(console.info).toHaveBeenCalledWith('GET /api/products?search=shirt 200 42ms');
  });
});
