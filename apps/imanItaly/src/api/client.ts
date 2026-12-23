const API_URL = import.meta.env.VITE_API_URL ?? '/api';

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`خطا در دریافت اطلاعات (${res.status})`);
  return res.json() as Promise<T>;
}

type Page<T> = { results: T[]; next: string | null };

/** هم پاسخ ساده (آرایه) و هم پاسخ صفحه‌بندی‌شده DRF را می‌خواند */
export async function apiGetAll<T>(path: string, signal?: AbortSignal): Promise<T[]> {
  const items: T[] = [];
  let url: string | null = path;
  while (url) {
    const data: T[] | Page<T> = await apiGet<T[] | Page<T>>(url, signal);
    if (Array.isArray(data)) return data;
    items.push(...data.results);
    // next آدرس کامل است؛ فقط query آن را برمی‌داریم
    url = data.next ? path.split('?')[0] + new URL(data.next, window.location.origin).search : null;
  }
  return items;
}
