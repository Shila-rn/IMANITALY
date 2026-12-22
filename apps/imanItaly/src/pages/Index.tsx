
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import HomePage from '../components/HomePage';
import ProductsPage from '../components/ProductsPage';
import CartPage, { CartItem } from '../components/CartPage';
import FavoritesPage from '../components/FavoritesPage';
import ProfilePage from '../components/ProfilePage';
import ProductDetailPage from '../components/ProductDetailPage';
import RegistrationPage from '../components/RegistrationPage';
import EditProfilePage from '../components/EditProfilePage';
import AddressesPage from '../components/AddressesPage';
import OrderHistoryPage from '../components/OrderHistoryPage';
import AboutPage from '../components/AboutPage';
import { Product } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  // Theme state
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false;
  });

  // Data hooks
  const { products, loading: productsLoading } = useProducts();

  // Page state
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  // Toast hook
  const { toast } = useToast();

  // Theme effect
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }, [isDark]);


  // Handlers
  const handleThemeToggle = () => {
    setIsDark(!isDark);
  };

  const handleAddToCart = (product: Product, quantity: number = 1, selectedColor?: string, selectedSize?: string) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => 
        item.id === product.id && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize
      );

      if (existingItem) {
        toast({
          title: 'به‌روزرسانی سبد خرید',
          description: `تعداد ${product.name} افزایش یافت`,
        });
        return prev.map(item =>
          item.id === product.id && 
          item.selectedColor === selectedColor && 
          item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        toast({
          title: 'افزودن به سبد خرید',
          description: `${product.name} به سبد خرید اضافه شد`,
        });
        return [...prev, { 
          ...product, 
          quantity, 
          selectedColor, 
          selectedSize 
        }];
      }
    });
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity === 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveFromCart = (id: number) => {
    const item = cartItems.find(item => item.id === id);
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast({
      title: 'حذف از سبد خرید',
      description: `${item?.name} از سبد خرید حذف شد`,
      variant: 'destructive',
    });
  };

  const handleToggleFavorite = (id: number) => {
    const product = products.find(p => p.id === id);
    setFavorites(prev => {
      const isFavorite = prev.includes(id);
      toast({
        title: isFavorite ? 'حذف از علاقمندی‌ها' : 'افزودن به علاقمندی‌ها',
        description: `${product?.name} ${isFavorite ? 'از علاقمندی‌ها حذف شد' : 'به علاقمندی‌ها اضافه شد'}`,
      });
      return isFavorite
        ? prev.filter(favId => favId !== id)
        : [...prev, id];
    });
  };

  const handleCartClick = () => {
    setCurrentPage('cart');
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setCurrentPage('products');
  };

  const handleUserIconClick = () => {
    setCurrentPage('profile');
  };

  const handleSaveProfile = (info: { name: string; phone: string; email: string }) => {
    // In a real app, this would save to backend
    console.log('Saving profile:', info);
    setCurrentPage('profile');
  };

  const handleSignOut = () => {
    // In a real app, this would clear auth state
    console.log('Signing out');
  };

  // Calculate counts
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const favoritesCount = favorites.length;


  // Render current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            products={products}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onViewProduct={handleViewProduct}
            onCategorySelect={setSelectedCategory}
            onPageChange={setCurrentPage}
          />
        );
      case 'products':
        return (
          <ProductsPage
            products={products}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onViewProduct={handleViewProduct}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        );
      case 'cart':
        return (
          <CartPage
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onPageChange={setCurrentPage}
          />
        );
      case 'favorites':
        return (
          <FavoritesPage
            products={products}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onViewProduct={handleViewProduct}
            onPageChange={setCurrentPage}
          />
        );
      case 'profile':
        return (
          <ProfilePage
            cartCount={cartCount}
            favoritesCount={favoritesCount}
            userInfo={{
              name: 'کاربر',
              phone: '09123456789',
              email: 'user@example.com'
            }}
            onEditProfile={() => setCurrentPage('edit-profile')}
            onViewAddresses={() => setCurrentPage('addresses')}
            onViewOrderHistory={() => setCurrentPage('order-history')}
            onSignOut={handleSignOut}
          />
        );
      case 'edit-profile':
        return (
          <EditProfilePage
            onBack={() => setCurrentPage('profile')}
            userInfo={{
              name: 'کاربر',
              phone: '09123456789',
              email: 'user@example.com'
            }}
            onSave={handleSaveProfile}
          />
        );
      case 'addresses':
        return (
          <AddressesPage
            onBack={() => setCurrentPage('profile')}
          />
        );
      case 'order-history':
        return (
          <OrderHistoryPage
            onBack={() => setCurrentPage('profile')}
          />
        );
      case 'about':
        return (
          <AboutPage
            onBack={() => setCurrentPage('home')}
          />
        );
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetailPage
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={(product, quantity, color, size) => handleAddToCart(product, quantity, color, size)}
            onBackToProducts={handleBackToProducts}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        isDark={isDark}
        onThemeToggle={handleThemeToggle}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCartClick={handleCartClick}
        onUserClick={handleUserIconClick}
        userName="کاربر"
      />
      
      <Navigation
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        favoritesCount={favoritesCount}
        cartCount={cartCount}
      />

      <main className="container px-4 py-8 pb-20 md:pb-8">
        {productsLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">بارگیری محصولات...</p>
          </div>
        ) : (
          renderCurrentPage()
        )}
      </main>
    </div>
  );
};

export default Index;
