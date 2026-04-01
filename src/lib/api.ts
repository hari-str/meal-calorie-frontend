import { useAuthStore } from '@/stores/authStore';
import type { ApiError } from '@/types';
import { StatusCode } from '@/types/enum';
import { ApiEndpoint } from '@/types/api';

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://xpcc.devb.zeak.io';


//API for Fetch data 
async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  requireAuth = false,
): Promise<T> {
  const url = `${getBaseUrl()}${path}`;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (requireAuth) {
    const token = useAuthStore.getState().token;
    if (token) {
      (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
    }
  }

  const response = await fetch(url, { ...options, headers });

  if (response.status === StatusCode.UNAUTHORIZED) {
    useAuthStore.getState().logout();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    throw new Error('Please log in to continue.');
  }

  if (response.status === StatusCode.FORBIDDEN) {
    useAuthStore.getState().logout();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    throw new Error('Session expired. Please log in again.');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error: ApiError = {
      error: data.error || 'Error',
      message: data.message || 'An error occurred',
      status_code: response.status,
    };
    if (
      response.status === StatusCode.TOO_MANY_REQUEST &&
      data.retryAfter !== undefined
    ) {
      error.retryAfter = data.retryAfter;
    }
    throw error;
  }

  return data as T;
}

//API for register
export async function register(data: {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
}) {
  return apiFetch<{
    message: string;
    token: string;
    user: { id: number; first_name: string; last_name: string; email: string };
  }>(
    ApiEndpoint.REGISTER,
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    false,
  );
}

//API for login
export async function login(data: { email: string; password: string }) {
  return apiFetch<{
    message: string;
    token: string;
    user: { id: number; first_name: string; last_name: string; email: string };
  }>(
    ApiEndpoint.LOGIN,
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    false,
  );
}

//API for get caloriess
export async function getCalories(data: {
  dish_name: string;
  servings: number;
}) {
  return apiFetch<import('@/types').CalorieResponse>(
    ApiEndpoint.GET_CALORIES,
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    true,
  );
}
