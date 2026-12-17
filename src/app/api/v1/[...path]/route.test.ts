/** @jest-environment node */
import { DELETE, GET, PATCH, POST } from './route';

const fetchMock = jest.fn<Promise<Response>, Parameters<typeof fetch>>();

beforeEach(() => {
  process.env.STOCKSENSE_API_URL = 'http://api.test';
  process.env.STOCKSENSE_API_KEY = 'secret-key';
  fetchMock.mockReset();
  global.fetch = fetchMock as typeof fetch;
  jest.spyOn(console, 'error').mockImplementation(() => {});
});

const handlers = { GET, POST, PATCH, DELETE };
const call = (method: keyof typeof handlers, path: string, init: RequestInit = {}) =>
  handlers[method](
    new Request(`https://web.test${path}`, {
      method,
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
      ...init,
    }),
  );
const sent = () => {
  const [url, init] = fetchMock.mock.calls[0];
  return { url: String(url), init, headers: Object.fromEntries(new Headers(init?.headers)) };
};

it('adds the key and forwards nothing else from the browser', async () => {
  fetchMock.mockResolvedValue(Response.json({ data: 1 }, { headers: { 'X-Request-Id': 'r1' } }));

  const res = await call('GET', '/api/v1/stocks/search?query=AT%26T', {
    headers: { Cookie: 'session=1', Authorization: 'Bearer x', 'X-API-Key': 'mine' },
  });

  expect(sent().url).toBe('http://api.test/api/v1/stocks/search?query=AT%26T');
  expect(sent().headers).toEqual({ 'x-api-key': 'secret-key' });
  expect(await res.json()).toEqual({ data: 1 });
  expect(Object.fromEntries(res.headers)).toEqual({
    'cache-control': 'private, no-store',
    'content-type': 'application/json',
    'x-request-id': 'r1',
  });
});

it('forwards the body of a change, and the API error as it is', async () => {
  const error = { error: { code: 'WATCHLIST_FULL', message: 'full' } };
  fetchMock.mockResolvedValue(Response.json(error, { status: 409 }));

  const res = await call('POST', '/api/v1/watchlist', {
    headers: { 'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/json' },
    body: '{"symbol":"NVDA"}',
  });

  expect(sent().init?.body).toBe('{"symbol":"NVDA"}');
  expect(sent().headers['content-type']).toBe('application/json');
  expect(res.status).toBe(409);
  expect(await res.json()).toEqual(error);
});

it('passes on a 204 without a body', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 204 }));
  const res = await call('DELETE', '/api/v1/watchlist/BRK.B');
  expect(sent().url).toBe('http://api.test/api/v1/watchlist/BRK.B');
  expect(res.status).toBe(204);
});

it.each([
  ['GET', '/api/v1/stocks/NVDA'],
  ['GET', '/api/v1/stocks/NVDA/candles?range=1D'],
  ['GET', '/api/v1/stocks/NVDA/indicators?range=1Y&indicators=ema20%2Crsi14'],
  ['GET', '/api/v1/watchlist?page=2'],
  ['GET', '/api/v1/stocks/NVDA/insight'],
  ['GET', '/api/v1/insights?page=1'],
  ['GET', '/api/v1/ping'],
  ['PATCH', '/api/v1/watchlist/order'],
] as const)('allows %s %s', async (method, path) => {
  fetchMock.mockResolvedValue(Response.json({}));
  expect((await call(method, path)).status).toBe(200);
  expect(sent().url).toBe(`http://api.test${path}`);
});

it.each([
  ['GET', '/api/v1/admin'],
  ['GET', '/api/v1/stocks/%2e%2e/%2e%2e/%2e%2e/swagger'],
  ['GET', '/api/v1/stocks/NVDA/candles/x'],
  ['GET', '/api/v1/stocks/NVDA/indicators/x'],
  ['GET', '/api/v1/insights/NVDA'],
  ['GET', '/api/v1/market/insight'],
  ['POST', '/api/v1/watchlist/order'],
  ['DELETE', '/api/v1/watchlist'],
] as const)('refuses %s %s without calling the API', async (method, path) => {
  expect((await call(method, path)).status).toBe(404);
  expect(fetchMock).not.toHaveBeenCalled();
});

it.each([
  ['POST', '/api/v1/watchlist'],
  ['PATCH', '/api/v1/watchlist/order'],
  ['DELETE', '/api/v1/watchlist/NVDA'],
] as const)('refuses a %s another site could send', async (method, path) => {
  const res = await call(method, path, { headers: { Origin: 'https://evil.test' } });
  expect(res.status).toBe(403);
  expect(fetchMock).not.toHaveBeenCalled();
});

it('answers 502 without details when the API cannot be reached', async () => {
  fetchMock.mockRejectedValue(new TypeError('connect ECONNREFUSED api.test'));
  const res = await call('GET', '/api/v1/ping');
  expect(res.status).toBe(502);
  expect(await res.text()).toBe('');
});

it.each(['STOCKSENSE_API_URL', 'STOCKSENSE_API_KEY'])('fails clearly without %s', async (name) => {
  delete process.env[name];
  await expect(call('GET', '/api/v1/ping')).rejects.toThrow('see .env.example');
  expect(fetchMock).not.toHaveBeenCalled();
});
