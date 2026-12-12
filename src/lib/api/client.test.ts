/** @jest-environment node */
import { ApiError, apiFetch } from './client';

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

const fetchMock = jest.fn<Promise<Response>, Parameters<typeof fetch>>();

beforeEach(() => {
  process.env.NEXT_PUBLIC_STOCKSENSE_API_URL = 'http://api.test';
  process.env.NEXT_PUBLIC_STOCKSENSE_API_KEY = 'test-key';
  fetchMock.mockReset();
  global.fetch = fetchMock as typeof fetch;
});

describe('apiFetch', () => {
  it('GETs base URL + /api/v1 path with the API key and returns data', async () => {
    fetchMock.mockResolvedValue(json(200, { data: { status: 'ok' } }));

    await expect(apiFetch('/ping')).resolves.toEqual({ status: 'ok' });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('http://api.test/api/v1/ping');
    expect(init).toMatchObject({ method: 'GET', headers: { 'X-API-Key': 'test-key' } });
    expect(init?.body).toBeUndefined();
  });

  it('sends a JSON body with Content-Type', async () => {
    fetchMock.mockResolvedValue(json(201, { data: { symbol: 'NVDA' } }));

    await apiFetch('/watchlist', { method: 'POST', body: { symbol: 'NVDA' } });

    const [, init] = fetchMock.mock.calls[0];
    expect(init?.method).toBe('POST');
    expect(init?.headers).toMatchObject({ 'Content-Type': 'application/json' });
    expect(init?.body).toBe('{"symbol":"NVDA"}');
  });

  it('returns undefined for 204', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
    await expect(apiFetch('/watchlist/NVDA', { method: 'DELETE' })).resolves.toBeUndefined();
  });

  it('throws ApiError with the error body fields', async () => {
    fetchMock.mockResolvedValue(
      json(409, {
        error: {
          code: 'WATCHLIST_FULL',
          message: 'Watchlist is full',
          requestId: 'req-1',
          timestamp: '2026-12-12T00:00:00Z',
        },
      }),
    );

    const error = await apiFetch('/watchlist', { method: 'POST', body: {} }).catch(
      (caught) => caught,
    );
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      status: 409,
      code: 'WATCHLIST_FULL',
      message: 'Watchlist is full',
      requestId: 'req-1',
    });
  });

  it('keeps field details on INVALID_PARAMETER', async () => {
    const details = [{ field: 'query', reason: 'REQUIRED' }];
    fetchMock.mockResolvedValue(
      json(400, {
        error: {
          code: 'INVALID_PARAMETER',
          message: 'bad',
          details,
          requestId: 'r',
          timestamp: '',
        },
      }),
    );
    await expect(apiFetch('/stocks/search')).rejects.toMatchObject({ details });
  });

  it('falls back to INTERNAL_ERROR and the X-Request-Id header when the body is not JSON', async () => {
    fetchMock.mockResolvedValue(
      new Response('Bad Gateway', { status: 502, headers: { 'X-Request-Id': 'req-2' } }),
    );
    await expect(apiFetch('/ping')).rejects.toMatchObject({
      status: 502,
      code: 'INTERNAL_ERROR',
      requestId: 'req-2',
    });
  });

  it('turns a network failure into NETWORK_ERROR', async () => {
    fetchMock.mockRejectedValue(new TypeError('fetch failed'));
    await expect(apiFetch('/ping')).rejects.toMatchObject({ status: 0, code: 'NETWORK_ERROR' });
  });

  it('rethrows aborts untouched so cancelled queries are not errors', async () => {
    const controller = new AbortController();
    controller.abort();
    const abort = new DOMException('aborted', 'AbortError');
    fetchMock.mockRejectedValue(abort);
    await expect(apiFetch('/ping', { signal: controller.signal })).rejects.toBe(abort);
  });

  it('fails clearly when the API URL is not configured', async () => {
    delete process.env.NEXT_PUBLIC_STOCKSENSE_API_URL;
    await expect(apiFetch('/ping')).rejects.toThrow('NEXT_PUBLIC_STOCKSENSE_API_URL is not set');
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
