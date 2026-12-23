import { useEffect, useState } from 'react';
import { Category, getCategories, getProducts } from '../api/products';
import type { Product } from '../components/ProductCard';

export function useCatalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    Promise.all([getProducts(controller.signal), getCategories(controller.signal)])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
        setLoading(false);
      })
      .catch((e: Error) => {
        if (controller.signal.aborted) return;
        setError(e.message);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return { products, categories, loading, error };
}
