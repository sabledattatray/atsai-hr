import { ApiResponse } from '@nexora/types';

const API_BASE_URL = typeof window !== 'undefined' ? '/api' : (process.env.API_URL || 'http://localhost:4000');

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(url, {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    credentials: 'include', // Ensures HttpOnly cookies are automatically sent & received
  });

  const json: ApiResponse<T> = await response.json();

  if (!response.ok || !json.success) {
    const errorMsg = json.error?.message || response.statusText || 'Request failed';
    throw new Error(errorMsg);
  }

  return json.data as T;
}
