import type { components } from './schema';

type ErrorBody = NonNullable<components['schemas']['Error']['error']>;
export type ApiErrorCode = ErrorBody['code'] | 'NETWORK_ERROR';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: ApiErrorCode,
    message: string,
    readonly requestId?: string,
    readonly details?: ErrorBody['details'],
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
};

/**
 * Calls the StockSense API and returns the `data` of its `{ data }` envelope.
 * Throws ApiError for non-2xx responses (code/message/requestId from the error body) and network failures.
 */
export async function apiFetch<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, signal } = options;
  const baseUrl = process.env.NEXT_PUBLIC_STOCKSENSE_API_URL;
  if (!baseUrl) throw new Error('NEXT_PUBLIC_STOCKSENSE_API_URL is not set (see .env.example)');
  const headers: Record<string, string> = {
    'X-API-Key': process.env.NEXT_PUBLIC_STOCKSENSE_API_KEY ?? '',
  };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  let res: Response;
  try {
    res = await fetch(`${baseUrl}/api/v1${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch (cause) {
    if (signal?.aborted) throw cause; // TanStack Query cancelled it: not an error to show
    throw new ApiError(0, 'NETWORK_ERROR', 'เชื่อมต่อเซิร์ฟเวอร์ไม่ได้');
  }

  if (res.status === 204) return undefined as T;
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const error: Partial<ErrorBody> | undefined = json?.error;
    throw new ApiError(
      res.status,
      error?.code ?? 'INTERNAL_ERROR',
      error?.message ?? `HTTP ${res.status}`,
      error?.requestId ?? res.headers.get('X-Request-Id') ?? undefined,
      error?.details,
    );
  }
  return json.data as T;
}
