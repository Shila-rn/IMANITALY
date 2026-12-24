const API_URL = import.meta.env.VITE_API_URL ?? '/api';

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

// هم JWT (توکن در localStorage با کلید access) و هم Session جنگو پشتیبانی می‌شود
function authHeaders(method: string): Record<string, string> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  const token = localStorage.getItem('access');
  if (token) headers.Authorization = `Bearer ${token}`;
  const csrf = document.cookie.match(/(?:^|; )csrftoken=([^;]+)/)?.[1];
  if (csrf && method !== 'GET') headers['X-CSRFToken'] = csrf;
  return headers;
}

function errorMessage(data: unknown, status: number): string {
  const detail = (data as { detail?: string } | null)?.detail;
  if (status === 401 || (status === 403 && !detail?.includes('CSRF'))) return 'لطفاً ابتدا وارد حساب کاربری شوید.';
  if (detail) return detail;
  if (status === 400 && data) return Object.values(data as object).flat().join(' ');
  return `خطا در ارتباط با سرور (${status})`;
}

export async function apiSend<T>(method: string, path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const headers = authHeaders(method);
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const res = await fetch(`${API_URL}${path}`, {
    method,
    signal,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(errorMessage(data, res.status), res.status);
  return data as T;
}

// محصولات عمومی‌اند؛ توکن نامعتبر نباید نمایش آن‌ها را خراب کند
export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, { signal, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new ApiError(`خطا در دریافت اطلاعات (${res.status})`, res.status);
  return res.json() as Promise<T>;
}

type Page<T> = { results: T[]; next: string | null };

export async function apiGetAll<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  const items: T[] = [];
  let url: string | null = path;
  while (url) {
    const data: T[] | Page<T> = await apiGet<T[] | Page<T>>(url, signal);
    if (Array.isArray(data)) return data;
    items.push(...data.results);
    url = data.next ? path.split('?')[0] + new URL(data.next, window.location.origin).search : null;
  }
  return items;
}
