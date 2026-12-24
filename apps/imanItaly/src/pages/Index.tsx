import { useState, useEffect } from "react";
import Header from "../components/Header";
import Navigation from "../components/Navigation";
import HomePage from "../components/HomePage";
import ProductsPage from "../components/ProductsPage";
import CartPage from "../components/CartPage";
import CheckoutPage from "../components/CheckoutPage";
import { useCart } from "../hooks/useCart";
import FavoritesPage from "../components/FavoritesPage";
import ProfilePage from "../components/ProfilePage";
import ProductDetailContainer from "../components/ProductDetailContainer";
import EditProfilePage from "../components/EditProfilePage";
import AddressesPage from "../components/AddressesPage";
import OrderHistoryPage from "../components/OrderHistoryPage";
import AboutPage from "../components/AboutPage";
import { Product } from "../components/ProductCard";
import { useCatalog } from "../hooks/useCatalog";
import { useToast } from "@/hooks/use-toast";

const USER_INFO = {
  name: "کاربر",
  phone: "09123456789",
  email: "user@example.com",
};

const Index = () => {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  // داده‌ها از بک‌اند
  const { products, categories, loading, error } = useCatalog();

  // نتیجه‌ی برگشت از درگاه: ?payment=success&order=12
  const [payment] = useState(() => new URLSearchParams(window.location.search));
  const [currentPage, setCurrentPage] = useState(
    payment.has("payment") ? "payment-result" : "home",
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const cart = useCart();
  const cartItems = cart.items;
  const [favorites, setFavorites] = useState<number[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    window.document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const showError = (e: Error) =>
    toast({ title: "خطا", description: e.message, variant: "destructive" });

  // رنگ و سایز از روی شناسه‌ی تنوع در سرور مشخص می‌شود
  const handleAddToCart = async (product: Product, quantity = 1) => {
    if (!product.variantId) {
      toast({
        title: "ناموجود",
        description: `${product.name} قابل سفارش نیست`,
        variant: "destructive",
      });
      return;
    }
    try {
      await cart.add(product.slug, product.variantId, quantity);
      toast({
        title: "افزودن به سبد خرید",
        description: `${product.name} به سبد خرید اضافه شد`,
      });
    } catch (e) {
      showError(e as Error);
    }
  };

  useEffect(() => {
    if (payment.get("payment") === "success") cart.clear();
    if (payment.has("payment"))
      window.history.replaceState(null, "", window.location.pathname);
  }, [payment]);

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage("product-detail");
  };

  // دکمه‌ی «افزودن» روی کارت: محصول چندتنوعی اول باید رنگ و سایزش انتخاب شود
  const handleCardAdd = (product: Product) => {
    if ((product.variantsCount ?? 0) > 1) {
      handleViewProduct(product);
      return;
    }
    handleAddToCart(product);
  };

  const handleRemoveFromCart = (id: number) => {
    cart.remove(id);
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    cart.update(id, quantity);
  };

  const handleToggleFavorite = (id: number) => {
    const product = products.find((p) => p.id === id);
    const isFavorite = favorites.includes(id);
    setFavorites((prev) =>
      isFavorite ? prev.filter((favId) => favId !== id) : [...prev, id],
    );
    toast({
      title: isFavorite ? "حذف از علاقمندی‌ها" : "افزودن به علاقمندی‌ها",
      description: `${product?.name} ${isFavorite ? "از علاقمندی‌ها حذف شد" : "به علاقمندی‌ها اضافه شد"}`,
    });
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setCurrentPage("products");
  };

  const handleSaveProfile = (info: {
    name: string;
    phone: string;
    email: string;
  }) => {
    console.log("Saving profile:", info); // هنوز API ندارد
    setCurrentPage("profile");
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const favoritesCount = favorites.length;

  // کارت‌ها و عملیات مشترک صفحه‌های محصول
  const listProps = {
    products,
    favorites,
    onToggleFavorite: handleToggleFavorite,
    onAddToCart: handleCardAdd,
    onViewProduct: handleViewProduct,
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <HomePage
            {...listProps}
            categories={categories}
            onCategorySelect={setSelectedCategory}
            onPageChange={setCurrentPage}
          />
        );
      case "products":
        return (
          <ProductsPage
            {...listProps}
            categories={categories}
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        );
      case "cart":
        return (
          <CartPage
            cartItems={cartItems}
            error={null}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            onPageChange={setCurrentPage}
          />
        );
      case "checkout":
        return (
          <CheckoutPage cartItems={cartItems} onPageChange={setCurrentPage} />
        );
      case "payment-result":
        return (
          <div className="text-center py-12">
            <p className="text-2xl font-bold mb-6">
              {payment.get("payment") === "success"
                ? `پرداخت موفق بود. سفارش شماره ${payment.get("order")} ثبت شد ✅`
                : "پرداخت ناموفق بود. سبد خرید شما حفظ شده است."}
            </p>
            <button
              onClick={() =>
                setCurrentPage(
                  payment.get("payment") === "success" ? "home" : "cart",
                )
              }
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg"
            >
              ادامه
            </button>
          </div>
        );
      case "favorites":
        return <FavoritesPage {...listProps} onPageChange={setCurrentPage} />;
      case "profile":
        return (
          <ProfilePage
            cartCount={cartCount}
            favoritesCount={favoritesCount}
            userInfo={USER_INFO}
            onEditProfile={() => setCurrentPage("edit-profile")}
            onViewAddresses={() => setCurrentPage("addresses")}
            onViewOrderHistory={() => setCurrentPage("order-history")}
            onSignOut={() => console.log("Signing out")}
          />
        );
      case "edit-profile":
        return (
          <EditProfilePage
            onBack={() => setCurrentPage("profile")}
            userInfo={USER_INFO}
            onSave={handleSaveProfile}
          />
        );
      case "addresses":
        return <AddressesPage onBack={() => setCurrentPage("profile")} />;
      case "order-history":
        return <OrderHistoryPage onBack={() => setCurrentPage("profile")} />;
      case "about":
        return <AboutPage onBack={() => setCurrentPage("home")} />;
      case "product-detail":
        return selectedProduct ? (
          <ProductDetailContainer
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct.id)}
            onToggleFavorite={handleToggleFavorite}
            onAddToCart={handleAddToCart}
            onBackToProducts={handleBackToProducts}
          />
        ) : null;
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">بارگیری محصولات...</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="text-center py-12">
          <p className="mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="text-primary font-medium"
          >
            تلاش دوباره
          </button>
        </div>
      );
    }
    return renderCurrentPage();
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        isDark={isDark}
        onThemeToggle={() => setIsDark(!isDark)}
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCartClick={() => setCurrentPage("cart")}
        onUserClick={() => setCurrentPage("profile")}
        userName="کاربر"
      />

      <Navigation
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        favoritesCount={favoritesCount}
        cartCount={cartCount}
      />

      <main className="container px-4 py-8 pb-20 md:pb-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default Index;
