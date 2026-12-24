import { apiSend } from './client';

export interface CartItem {
  id: number; // شناسه‌ی آیتم سبد
  variantId: number;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  originalPrice: number; // قیمت قبل از تخفیف
  quantity: number;
  stock: number;
  isAvailable: boolean;
}

interface ApiCartItem {
  id: number;
  variant_id: number;
  product_name: string;
  image: string | null;
  color: string;
  size: string;
  unit_price: string;
  original_price: string;
  quantity: number;
  available_stock: number;
  is_available: boolean;
}

export async function getCart(): Promise<CartItem[]> {
  const data = await apiSend<{ items: ApiCartItem[] }>('GET', '/cart/');
  return data.items.map((i) => ({
    id: i.id,
    variantId: i.variant_id,
    name: i.product_name,
    image: i.image ?? '',
    color: i.color,
    size: i.size,
    price: Number(i.unit_price),
    originalPrice: Number(i.original_price),
    quantity: i.quantity,
    stock: i.available_stock,
    isAvailable: i.is_available,
  }));
}

export const addCartItem = (variant_id: number, quantity: number) =>
  apiSend('POST', '/cart/items/', { variant_id, quantity });
export const updateCartItem = (id: number, quantity: number) =>
  apiSend('PATCH', `/cart/items/${id}/`, { quantity });
export const removeCartItem = (id: number) => apiSend('DELETE', `/cart/items/${id}/`);

// قبل از پرداخت، سبد مرورگر جایگزین سبد سرور می‌شود
export async function syncCart(items: CartItem[]) {
  for (const old of await getCart()) await removeCartItem(old.id);
  for (const item of items) await addCartItem(item.variantId, item.quantity);
}