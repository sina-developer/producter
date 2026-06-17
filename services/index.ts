import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type AxiosError,
} from 'axios';
import { toast } from 'sonner';

export class ApiError extends Error {
  readonly statusCode: number;
  readonly data: unknown;

  constructor(message: string, statusCode: number, data: unknown) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.data = data;
  }
}

interface ApiErrorPayload {
  error?: {
    message?: string;
    [key: string]: unknown;
  };
}

const DEFAULT_TIMEOUT_MS = 30_000;

function resolveBaseUrl() {
  return process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api';
}

export function createApiClient(
  baseURL: string = resolveBaseUrl(),
): AxiosInstance {
  const client = axios.create({
    baseURL,
    timeout: DEFAULT_TIMEOUT_MS,
    headers: { 'Content-Type': 'application/json' },
  });

  client.interceptors.response.use(
    (response: AxiosResponse) => response,
    (error: AxiosError<ApiErrorPayload>) => {
      const status = error.response?.status ?? 0;
      const payload = error.response?.data;
      const message =
        payload?.error?.message ?? error.message ?? 'Network error';

      if (!error.response) {
        const isTimeout = error.code === 'ECONNABORTED';
        toast.error(isTimeout ? 'Request timed out' : 'Connection error', {
          description: isTimeout
            ? 'The server took too long to respond. Please try again.'
            : 'Could not reach the server. Check your connection and try again.',
        });
      }

      return Promise.reject(new ApiError(message, status, payload?.error));
    },
  );

  return client;
}

export const apiClient = createApiClient();

export const http = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.get<T>(url, config),
  post: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    apiClient.post<T>(url, body, config),
  put: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    apiClient.put<T>(url, body, config),
  patch: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) =>
    apiClient.patch<T>(url, body, config),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    apiClient.delete<T>(url, config),
};
