
import { useState } from 'react';
import { ArrowLeft, Heart, ShoppingCart, Star, Minus, Plus } from 'lucide-react';
import { Product } from './ProductCard';
import ImagePlaceholder from './ImagePlaceholder';

interface ProductDetailPageProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product, quantity: number, selectedColor?: string, selectedSize?: string) => void;
  onBackToProducts: () => void;
}

const ProductDetailPage = ({ 
  product, 
  isFavorite, 
  onToggleFavorite, 
  onAddToCart, 
  onBackToProducts 
}: ProductDetailPageProps) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  const images = product.images || [product.image];
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedColor, selectedSize);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBackToProducts}
          className="h-10 w-10 rounded-full border bg-background hover:bg-accent transition-colors flex items-center justify-center hover-scale"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="text-2xl font-bold">جزئیات محصول</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
            <ImagePlaceholder
              src={images[selectedImageIndex]}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.isOnSale && (
                <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {discountPercent}% تخفیف
                </span>
              )}
              {product.isBestSeller && (
                <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  پرفروش
                </span>
              )}
            </div>

            {/* Favorite Button */}
            <button
              onClick={() => onToggleFavorite(product.id)}
              className="absolute top-4 right-4 h-10 w-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background transition-colors hover-scale"
            >
              <Heart 
                className={`h-5 w-5 transition-colors ${
                  isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
                }`} 
              />
            </button>
          </div>

          {/* Thumbnail Images */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`flex-shrink-0 aspect-square w-20 rounded-lg overflow-hidden border-2 transition-colors ${
                    selectedImageIndex === index ? 'border-primary' : 'border-transparent'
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

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">•</span>
              <span className="text-sm text-muted-foreground">کد محصول: {product.id}</span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">
              {product.price.toLocaleString('fa-IR')} تومان
            </span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                {product.originalPrice.toLocaleString('fa-IR')}
              </span>
            )}
          </div>

          {/* Description */}
          {product.description && (
            <div>
              <h3 className="text-lg font-bold mb-2">توضیحات</h3>
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
          )}

          {/* Material */}
          {product.material && (
            <div>
              <h3 className="text-lg font-bold mb-2">جنس</h3>
              <p className="text-muted-foreground">{product.material}</p>
            </div>
          )}

          {/* Color Selection */}
          {product.colors && product.colors.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-3">رنگ:</h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`relative w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color.name ? 'border-primary scale-110' : 'border-border'
                    }`}
                    style={{ backgroundColor: color.value }}
                    aria-label={color.name}
                  >
                    {selectedColor === color.name && (
                      <div className="absolute inset-0 rounded-full bg-white/20"></div>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-2">انتخاب شده: {selectedColor}</p>
            </div>
          )}

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-3">سایز:</h3>
              <div className="flex gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      selectedSize === size 
                        ? 'bg-primary text-primary-foreground border-primary' 
                        : 'bg-background border-border hover:bg-accent'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <h3 className="text-lg font-bold mb-3">تعداد:</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleQuantityChange(quantity - 1)}
                className="h-10 w-10 rounded-lg border bg-background hover:bg-accent transition-colors flex items-center justify-center"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-lg font-medium min-w-[2rem] text-center">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(quantity + 1)}
                className="h-10 w-10 rounded-lg border bg-background hover:bg-accent transition-colors flex items-center justify-center"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-lg font-bold text-lg transition-colors flex items-center justify-center gap-3 hover-scale"
          >
            <ShoppingCart className="h-5 w-5" />
            افزودن به سبد خرید
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;

