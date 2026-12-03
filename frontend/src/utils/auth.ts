const API_URL = (() => {
  const configuredUrl = import.meta.env.VITE_API_URL?.trim();
  const pageHost = typeof window === 'undefined' ? '' : window.location.hostname;
  const isRemotePage = pageHost !== '' && pageHost !== 'localhost' && pageHost !== '127.0.0.1';

  // A deployed browser must never interpret localhost as the AWS server. For
  // same-IP deployments, the API listens on port 8000 of the frontend's host.
  if (isRemotePage && (!configuredUrl || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(configuredUrl))) {
    return `${window.location.protocol}//${pageHost}:8000`;
  }

  return configuredUrl || 'http://127.0.0.1:8000';
})();
const TOKEN_KEY = 'prophub_access_token';

export interface AuthUser {
  id: number;
  email: string;
  role: 'admin' | 'employee' | 'owner' | 'user';
  account_status: 'pending' | 'approved' | 'rejected';
  is_active: boolean;
}

export interface AuthResponse {
  access_token: string;
  token_type: 'bearer';
  expires_in: number;
  user: AuthUser;
}

export function getApiUrl(path: string) { return `${API_URL}${path}`; }
export function getMediaUrl(path: string) { return path.startsWith('http') ? path : getApiUrl(path); }
export function getToken() { return sessionStorage.getItem(TOKEN_KEY); }
export function saveToken(token: string) { sessionStorage.setItem(TOKEN_KEY, token); }
export function clearToken() { sessionStorage.removeItem(TOKEN_KEY); }

export async function login(email: string, password: string): Promise<AuthResponse> {
  const response = await fetch(getApiUrl('/api/auth/login'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
  if (!response.ok) {
    const body = await response.text();
    let detail = 'Unable to sign in';
    if (body) {
      try { detail = JSON.parse(body).detail ?? detail; } catch { /* non-JSON error response */ }
    }
    throw new Error(detail);
  }
  const data = (await response.json()) as AuthResponse;
  saveToken(data.access_token);
  return data;
}

export function register(email: string, password: string) {
  return apiRequest<AuthUser>('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) });
}

export function getGoogleLoginUrl() { return getApiUrl('/api/auth/google/login'); }
export function getGoogleStatus() { return apiRequest<{ configured: boolean }>('/api/auth/google/status'); }

export async function apiRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (!(init.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(getApiUrl(path), { ...init, headers });
  if (!response.ok) {
    const body = await response.text();
    let detail = 'Request failed';
    if (body) {
      try { detail = JSON.parse(body).detail ?? detail; } catch { /* non-JSON error response */ }
    }
    throw new Error(detail);
  }
  if (response.status === 204) return undefined as T;
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) return undefined as T;
  return response.json() as Promise<T>;
}
