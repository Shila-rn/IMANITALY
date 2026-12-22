
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import ImagePlaceholder from './ImagePlaceholder';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  images?: string[];
  rating: number;
  isOnSale?: boolean;
  isBestSeller?: boolean;
  isAvailable?: boolean;
  colors?: { name: string; value: string }[];
  sizes?: string[];
  description?: string;
  material?: string;
}

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

const ProductCard = ({ product, isFavorite, onToggleFavorite, onAddToCart, onViewProduct }: ProductCardProps) => {
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative bg-card rounded-xl border card-shadow overflow-hidden animate-fade-in">
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <ImagePlaceholder
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isOnSale && (
            <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold animate-scale-in">
              {discountPercent}% تخفیف
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
              پرفروش
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={() => onToggleFavorite(product.id)}
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-background/80 backdrop-blur flex items-center justify-center hover:bg-background transition-colors hover-scale"
          aria-label={isFavorite ? 'حذف از علاقمندی‌ها' : 'افزودن به علاقمندی‌ها'}
        >
          <Heart 
            className={`h-4 w-4 transition-colors ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
            }`} 
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-lg mb-2 line-clamp-2">{product.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{product.rating}</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mb-4">
          <span className="font-bold text-lg text-primary">
            {product.price.toLocaleString('fa-IR')} تومان
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {product.originalPrice.toLocaleString('fa-IR')}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => onViewProduct(product)}
            className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/90 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 hover-scale"
          >
            <Eye className="h-4 w-4" />
            مشاهده
          </button>
          <button
            onClick={() => onAddToCart(product)}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-2.5 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 hover-scale"
          >
            <ShoppingCart className="h-4 w-4" />
            افزودن
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

