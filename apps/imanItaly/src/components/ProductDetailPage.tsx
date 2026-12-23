import { useState } from "react";
import { ArrowLeft, Heart, ShoppingCart, Minus, Plus } from "lucide-react";
import { Product } from "./ProductCard";
import ImagePlaceholder from "./ImagePlaceholder";

interface ProductDetailPageProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (
    product: Product,
    quantity: number,
    selectedColor?: string,
    selectedSize?: string,
  ) => void;
  onBackToProducts: () => void;
}

const ProductDetailPage = ({
  product,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
  onBackToProducts,
}: ProductDetailPageProps) => {
  const variants = product.variants ?? [];
  const [variantId, setVariantId] = useState(
    () => (variants.find((v) => v.stock > 0) ?? variants[0])?.id,
  );
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const variant = variants.find((v) => v.id === variantId);
  const images = [...(variant?.images ?? []), ...(product.images ?? [])];
  const price = variant?.price ?? product.price;
  const originalPrice = variant?.originalPrice;
  const stock = variant?.stock ?? 0;
  const discountPercent = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  // ترکیبی را انتخاب می‌کند که واقعاً وجود دارد
  const choose = (key: "color" | "size", value: string) => {
    const other = key === "color" ? "size" : "color";
    const next =
      variants.find((v) => v[key] === value && v[other] === variant?.[other]) ??
      variants.find((v) => v[key] === value);
    if (!next) return;
    setVariantId(next.id);
    setImageIndex(0);
    setQuantity(1);
  };

  const handleAddToCart = () =>
    onAddToCart(
      {
        ...product,
        price,
        originalPrice,
        variantId: variant?.id,
        image: images[0] ?? "",
      },
      quantity,
      variant?.color,
      variant?.size,
    );

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBackToProducts}
          className="h-10 w-10 rounded-full border bg-background hover:bg-accent flex items-center justify-center hover-scale"
          aria-label="بازگشت"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="text-2xl font-bold">جزئیات محصول</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
            <ImagePlaceholder
              src={images[imageIndex] ?? ""}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            {discountPercent > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                {discountPercent}% تخفیف
              </span>
            )}
            <button
              onClick={() => onToggleFavorite(product.id)}
              className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover-scale"
              aria-label="علاقمندی"
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? "fill-red-500 text-red-500" : "text-muted-foreground"}`}
              />
            </button>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setImageIndex(index)}
                  className={`flex-shrink-0 aspect-square w-20 rounded-lg overflow-hidden border-2 ${
                    imageIndex === index
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                >
                  <ImagePlaceholder
                    src={image}
                    alt={`${product.name} - تصویر ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
            <span className="text-sm text-muted-foreground">
              کد محصول: {product.id}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">
              {price.toLocaleString("fa-IR")} تومان
            </span>
            {originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                {originalPrice.toLocaleString("fa-IR")}
              </span>
            )}
          </div>

          {product.description && (
            <div>
              <h3 className="text-lg font-bold mb-2">توضیحات</h3>
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

          {!!product.colors?.length && (
            <div>
              <h3 className="text-lg font-bold mb-3">رنگ:</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => choose("color", color.name)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      variant?.color === color.name
                        ? "border-primary scale-110"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: color.value }}
                    aria-label={color.name}
                  />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                انتخاب شده: {variant?.color}
              </p>
            </div>
          )}

          {!!product.sizes?.length && (
            <div>
              <h3 className="text-lg font-bold mb-3">سایز:</h3>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => choose("size", size)}
                    className={`px-4 py-2 rounded-lg border ${
                      variant?.size === size
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background hover:bg-accent"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-lg font-bold mb-3">تعداد:</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="h-10 w-10 rounded-lg border bg-background hover:bg-accent flex items-center justify-center"
                aria-label="کم کردن"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-lg font-medium min-w-[2rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(stock || 1, q + 1))}
                className="h-10 w-10 rounded-lg border bg-background hover:bg-accent flex items-center justify-center"
                aria-label="زیاد کردن"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={stock === 0}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 py-3 rounded-lg font-bold text-lg flex items-center justify-center gap-3 hover-scale"
          >
            <ShoppingCart className="h-5 w-5" />
            {stock === 0 ? "ناموجود" : "افزودن به سبد خرید"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
