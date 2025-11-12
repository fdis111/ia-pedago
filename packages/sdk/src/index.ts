import ky from 'ky';
import { z } from 'zod';

const authResponseSchema = z.object({
  token: z.string()
});

type SDKOptions = {
  baseUrl: string;
  getToken?: () => string | undefined;
};

type RequestOptions = {
  method?: 'get' | 'post' | 'patch' | 'delete';
  json?: unknown;
  searchParams?: Record<string, string | number | undefined>;
};

export function createIaPedagoClient(options: SDKOptions) {
  const client = ky.create({
    prefixUrl: options.baseUrl.replace(/\/$/, ''),
    hooks: {
      beforeRequest: [
        (request) => {
          const token = options.getToken?.();
          if (token) {
            request.headers.set('authorization', `Bearer ${token}`);
          }
        }
      ]
    }
  });

  async function request<T>(path: string, opts: RequestOptions = {}) {
    const response = await client(path, {
      method: opts.method ?? 'get',
      json: opts.json,
      searchParams: opts.searchParams
    });
    return (await response.json()) as T;
  }

  return {
    auth: {
      login(payload: { email: string; password: string }) {
        return request<z.infer<typeof authResponseSchema>>('auth/login', {
          method: 'post',
          json: payload
        });
      },
      register(payload: { tenantId: string; email: string; password: string; firstName: string; lastName: string }) {
        return request<z.infer<typeof authResponseSchema>>('auth/register', {
          method: 'post',
          json: payload
        });
      }
    },
    courses: {
      list(tenantId: string) {
        return request<{ data: unknown[] }>('courses', {
          searchParams: { tenantId }
        });
      }
    }
  };
}

export type IaPedagoClient = ReturnType<typeof createIaPedagoClient>;
