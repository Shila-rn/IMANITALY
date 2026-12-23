import { useEffect, useState, ComponentProps } from "react";
import { getProduct } from "../api/products";
import type { Product } from "./ProductCard";
import ProductDetailPage from "./ProductDetailPage";

type Props = ComponentProps<typeof ProductDetailPage>;

// لیست محصولات رنگ و سایز ندارد، پس جزئیات را جداگانه می‌گیریم
const ProductDetailContainer = (props: Props) => {
  const [detail, setDetail] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const slug = props.product.slug;

  useEffect(() => {
    const controller = new AbortController();
    setDetail(null);
    setError(null);
    getProduct(slug, controller.signal)
      .then(setDetail)
      .catch((e: Error) => !controller.signal.aborted && setError(e.message));
    return () => controller.abort();
  }, [slug]);

  if (error || !detail) {
    return (
      <div className="text-center py-12">
        <p className="mb-4">{error ?? "در حال بارگذاری..."}</p>
        <button onClick={props.onBackToProducts} className="text-primary">
          بازگشت به محصولات
        </button>
      </div>
    );
  }

  return <ProductDetailPage key={detail.id} {...props} product={detail} />;
};

export default ProductDetailContainer;
