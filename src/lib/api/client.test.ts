/** @jest-environment node */
import { ApiError, apiFetch } from './client';

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

const fetchMock = jest.fn<Promise<Response>, Parameters<typeof fetch>>();
const reload = jest.fn();

beforeEach(() => {
  fetchMock.mockReset();
  reload.mockReset();
  global.fetch = fetchMock as typeof fetch;
  global.window = { location: { reload } } as unknown as typeof window;
});

describe('apiFetch', () => {
  it('GETs /api/v1 + path on this site, without an API key, and returns data', async () => {
    fetchMock.mockResolvedValue(json(200, { data: { status: 'ok' } }));

    await expect(apiFetch('/ping')).resolves.toEqual({ status: 'ok' });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('/api/v1/ping');
    expect(init?.method).toBe('GET');
    expect(init?.headers).toEqual({ 'X-Requested-With': 'XMLHttpRequest' });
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

  it.each([
    {
      name: 'reloads to sign in again when the login in front of the site expired',
      response: () => new Response('Invalid IAP credentials', { status: 401 }),
      reloads: 1,
    },
    {
      name: 'does not reload when the API itself refuses the key',
      response: () => json(401, { error: { code: 'UNAUTHORIZED', message: 'bad key' } }),
      reloads: 0,
    },
  ])('$name', async ({ response, reloads }) => {
    fetchMock.mockResolvedValue(response());
    await expect(apiFetch('/ping')).rejects.toMatchObject({ status: 401 });
    expect(reload).toHaveBeenCalledTimes(reloads);
  });
});
