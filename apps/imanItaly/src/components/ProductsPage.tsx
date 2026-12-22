
import { Product } from './ProductCard';
import ProductCard from './ProductCard';

interface ProductsPageProps {
  products: Product[];
  favorites: number[];
  onToggleFavorite: (id: number) => void;
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
  searchQuery: string;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProductsPage = ({ 
  products, 
  favorites, 
  onToggleFavorite, 
  onAddToCart,
  onViewProduct,
  searchQuery,
  selectedCategory,
  onCategoryChange
}: ProductsPageProps) => {
  const categories = [
    { id: 'all', name: 'همه محصولات' },
    { id: 'تیشرت', name: 'تیشرت‌ها' },
    { id: 'شلوار', name: 'شلوارها' },
    { id: 'کمربند', name: 'کمربندها' },
  ];

  // Filter products based on search and category
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filter */}
        <aside className="lg:w-64 space-y-6">
          <div className="bg-card p-6 rounded-xl border">
            <h3 className="font-bold text-lg mb-4">دسته‌بندی</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={`w-full text-right p-3 rounded-lg transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Results Count */}
          <div className="bg-card p-4 rounded-xl border">
            <p className="text-sm text-muted-foreground">
              {filteredProducts.length} محصول یافت شد
            </p>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="flex-1">
          <div className="mb-6">
            <h1 className="text-3xl font-bold mb-2">محصولات</h1>
            {searchQuery && (
              <p className="text-muted-foreground">
                نتایج جستجو برای: "{searchQuery}"
              </p>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="h-32 w-32 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <span className="text-4xl">🔍</span>
                </div>
                <h3 className="text-xl font-bold mb-2">محصولی یافت نشد</h3>
                <p className="text-muted-foreground mb-4">
                  متأسفانه محصولی با این مشخصات پیدا نکردیم.
                </p>
                <button
                  onClick={() => onCategoryChange('all')}
                  className="bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  مشاهده همه محصولات
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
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
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductsPage;
