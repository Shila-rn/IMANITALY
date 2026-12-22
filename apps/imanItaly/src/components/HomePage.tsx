
import ProductCard, { Product } from './ProductCard';

interface HomePageProps {
  products: Product[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  onCategorySelect: (category: string) => void;
  onPageChange: (page: string) => void;
}

const HomePage = ({ 
  products, 
  favorites, 
  onToggleFavorite, 
  onAddToCart,
  onViewProduct,
  onCategorySelect,
  onPageChange 
}: HomePageProps) => {
  const categories = [
    { id: 'all', name: 'همه محصولات', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop' },
    { id: 'تیشرت', name: 'تیشرت‌ها', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop' },
    { id: 'شلوار', name: 'شلوارها', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop' },
    { id: 'کمربند', name: 'کمربندها', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
  ];

  const bestSellers = products.filter(p => p.isBestSeller);
  const onSaleProducts = products.filter(p => p.isOnSale);

  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect(categoryId);
    onPageChange('products');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <section className="relative h-96 md:h-[500px] rounded-2xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=600&fit=crop"
          alt="بنر اصلی"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
          <div className="container px-4">
            <div className="max-w-lg text-white">
              <h2 className="text-4xl md:text-6xl font-bold mb-4">
                مد و <span className="text-primary">استایل</span> مردانه
              </h2>
              <p className="text-lg md:text-xl mb-6 opacity-90">
                بهترین کیفیت، آخرین مد، قیمت مناسب
              </p>
              <button 
                onClick={() => onPageChange('products')}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-bold text-lg transition-colors hover-scale"
              >
                مشاهده محصولات
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <h2 className="text-2xl font-bold mb-6">دسته‌بندی محصولات</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="group relative aspect-square rounded-xl overflow-hidden hover-scale"
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                <h3 className="text-white font-bold p-4 text-lg">{category.name}</h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">محصولات پرفروش</h2>
            <button 
              onClick={() => onPageChange('products')}
              className="text-primary hover:text-primary/80 font-medium"
            >
              مشاهده همه
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </section>
      )}

      {/* On Sale Products */}
      {onSaleProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">محصولات با تخفیف</h2>
            <button 
              onClick={() => onPageChange('products')}
              className="text-primary hover:text-primary/80 font-medium"
            >
              مشاهده همه
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {onSaleProducts.slice(0, 6).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onViewProduct={onViewProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
