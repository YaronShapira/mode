import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import App from './App.tsx';

describe('App', () => {
  it('shows the server and database status from the health check', async () => {
    const healthResponse = { json: vi.fn().mockResolvedValue({ status: 'ok', database: 'up' }) };

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(healthResponse));

    render(<App />);

    expect(await screen.findByText('Server: ok · Database: up')).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/health');
  });

  it('shows a connection error when the server does not answer', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));

    render(<App />);

    expect(await screen.findByText('No connection to the server')).toBeInTheDocument();
  });
});
