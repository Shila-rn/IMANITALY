import { useEffect, useState } from 'react';
import type { CartItem } from '../api/cart';
import { getProduct } from '../api/products';

// سبد در مرورگر ذخیره می‌شود و برای افزودن به آن ورود لازم نیست
const KEY = 'guest-cart';

function load(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]');
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items));
  }, [items]);

  const add = async (slug: string, variantId: number, quantity: number) => {
    const product = await getProduct(slug);
    const v = product.variants?.find((x) => x.id === variantId);
    if (!v) throw new Error('این تنوع دیگر موجود نیست');
    const current = load().find((i) => i.id === variantId)?.quantity ?? 0;
    const total = current + quantity;
    if (total > v.stock) throw new Error('تعداد درخواستی بیشتر از موجودی است');

    const item: CartItem = {
      id: v.id,
      variantId: v.id,
      name: product.name,
      image: v.images[0] ?? product.image,
      color: v.color ?? '',
      size: v.size ?? '',
      price: v.price,
      originalPrice: v.originalPrice ?? v.price,
      quantity: total,
      stock: v.stock,
      isAvailable: true,
    };
    setItems((prev) =>
      prev.some((i) => i.id === item.id) ? prev.map((i) => (i.id === item.id ? item : i)) : [...prev, item],
    );
  };

  return {
    items,
    add,
    update: (id: number, quantity: number) =>
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i))),
    remove: (id: number) => setItems((prev) => prev.filter((i) => i.id !== id)),
    clear: () => setItems([]),
  };
}