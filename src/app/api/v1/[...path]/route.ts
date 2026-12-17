/** The only API calls the browser may make through this server, which adds the key. */
const ALLOWED: Record<string, RegExp> = {
  GET: /^\/api\/v1\/(ping|insights|stocks\/search|stocks\/[^/]+(\/candles|\/indicators|\/insight)?|watchlist)$/,
  POST: /^\/api\/v1\/watchlist$/,
  PATCH: /^\/api\/v1\/watchlist\/order$/,
  DELETE: /^\/api\/v1\/watchlist\/[^/]+$/,
};

async function forward(request: Request) {
  const { method } = request;
  const { pathname, search } = new URL(request.url);
  if (!ALLOWED[method]?.test(pathname)) return new Response(null, { status: 404 });
  // Another site cannot send this header without a CORS preflight, which this server never allows.
  if (method !== 'GET' && request.headers.get('X-Requested-With') !== 'XMLHttpRequest') {
    return new Response(null, { status: 403 });
  }

  const { STOCKSENSE_API_URL: apiUrl, STOCKSENSE_API_KEY: apiKey } = process.env;
  if (!apiUrl || !apiKey) {
    throw new Error('STOCKSENSE_API_URL and STOCKSENSE_API_KEY must be set (see .env.example)');
  }

  const headers = new Headers({ 'X-API-Key': apiKey });
  const contentType = request.headers.get('Content-Type');
  if (contentType) headers.set('Content-Type', contentType);

  try {
    const upstream = await fetch(new URL(pathname + search, apiUrl), {
      method,
      headers,
      body: method === 'GET' ? undefined : await request.text(),
      redirect: 'error',
      signal: AbortSignal.timeout(30_000),
    });
    const responseHeaders = new Headers({ 'Cache-Control': 'private, no-store' });
    for (const name of ['Content-Type', 'X-Request-Id']) {
      const value = upstream.headers.get(name);
      if (value) responseHeaders.set(name, value);
    }
    return new Response(upstream.body, { status: upstream.status, headers: responseHeaders });
  } catch (cause) {
    console.error(`API unreachable: ${method} ${pathname}`, cause);
    return new Response(null, { status: 502 });
  }
}

export { forward as DELETE, forward as GET, forward as PATCH, forward as POST };
