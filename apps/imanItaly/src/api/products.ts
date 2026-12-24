import { apiGet, apiGetAll } from './client';
import type { Product, Variant } from '../components/ProductCard';

export interface Category {
  id: string; // همان slug
  name: string;
  image: string | null;
}

interface ApiCategory { id: number; name: string; slug: string; image: string | null }

interface ApiListProduct {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  category: ApiCategory;
  primary_image: string | null;
  is_featured: boolean;
  price: string | null;
  original_price: string | null;
  is_available: boolean;
  default_variant_id: number | null;
  variants_count: number;
}

interface ApiImage { image: string; is_primary: boolean }

interface ApiVariant {
  id: number;
  price: string;
  final_price: string;
  stock: number;
  color: string;
  color_code: string;
  size: string;
  images: ApiImage[];
}

interface ApiDetailProduct {
  id: number;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  category: ApiCategory;
  images: ApiImage[];
  variants: ApiVariant[];
  is_featured: boolean;
}

const primaryFirst = (images: ApiImage[]) =>
  [...images].sort((a, b) => Number(b.is_primary) - Number(a.is_primary)).map((i) => i.image);

export async function getCategories(signal?: AbortSignal): Promise<Category[]> {
  const data = await apiGetAll<ApiCategory>('/products/categories/', signal);
  return data.map((c) => ({ id: c.slug, name: c.name, image: c.image }));
}

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const data = await apiGetAll<ApiListProduct>('/products/', signal);
  return data.map((p) => {
    const price = Number(p.price ?? 0);
    const original = p.original_price ? Number(p.original_price) : undefined;
    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      price,
      originalPrice: original,
      isOnSale: original !== undefined,
      category: p.category.slug,
      image: p.primary_image ?? '',
      description: p.short_description,
      isBestSeller: p.is_featured,
      isAvailable: p.is_available,
      variantId: p.default_variant_id ?? undefined,
      variantsCount: p.variants_count,
    };
  });
}

export async function getProduct(slug: string, signal?: AbortSignal): Promise<Product> {
  const p = await apiGet<ApiDetailProduct>(`/products/${slug}/`, signal);

  const variants: Variant[] = p.variants.map((v) => {
    return {
      id: v.id,
      price: Number(v.final_price),
      originalPrice: Number(v.final_price) < Number(v.price) ? Number(v.price) : undefined,
      stock: v.stock,
      color: v.color || undefined,
      size: v.size || undefined,
      images: primaryFirst(v.images),
    };
  });

  const unique = (list: (string | undefined)[]) => [...new Set(list.filter(Boolean) as string[])];
  const first = variants.find((v) => v.stock > 0) ?? variants[0];
  const images = primaryFirst(p.images);

  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: first?.price ?? 0,
    originalPrice: first?.originalPrice,
    isOnSale: first?.originalPrice !== undefined,
    category: p.category.slug,
    image: images[0] ?? first?.images[0] ?? '',
    images,
    description: p.description || p.short_description,
    isBestSeller: p.is_featured,
    isAvailable: variants.some((v) => v.stock > 0),
    colors: unique(variants.map((v) => v.color)).map((name) => ({
      name,
      value: p.variants.find((v) => v.color === name)!.color_code,
    })),
    sizes: unique(variants.map((v) => v.size)),
    variants,
  };
}