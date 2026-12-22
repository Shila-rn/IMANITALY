
import ProductCard, { Product } from './ProductCard';
import { Heart } from 'lucide-react';

interface FavoritesPageProps {
  products: Product[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onPageChange: (page: string) => void;
}

const FavoritesPage = ({ products, favorites, onToggleFavorite, onAddToCart, onViewProduct, onPageChange }: FavoritesPageProps) => {
  const favoriteProducts = products.filter(product => favorites.includes(product.id));

  if (favoriteProducts.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="max-w-md mx-auto">
          <div className="h-32 w-32 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
            <Heart className="h-16 w-16 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-4">لیست علاقمندی‌های شما خالی است</h2>
          <p className="text-muted-foreground mb-6">
            هنوز محصولی را به علاقمندی‌های خود اضافه نکرده‌اید.
          </p>
          <button
            onClick={() => onPageChange('products')}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors hover-scale"
          >
            کاوش محصولات
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">علاقمندی‌ها</h1>
        <p className="text-muted-foreground">
          {favoriteProducts.length} محصول در لیست علاقمندی‌های شما
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
            onAddToCart={onAddToCart}
            onViewProduct={onViewProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default FavoritesPage;
