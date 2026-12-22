
import { Home, Package, ShoppingCart, Heart, User, Info } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  favoritesCount: number;
  cartCount: number;
}

const Navigation = ({ currentPage, onPageChange, favoritesCount, cartCount }: NavigationProps) => {
  const navItems = [
    { id: 'home', label: 'خانه', icon: Home, count: 0 },
    { id: 'products', label: 'محصولات', icon: Package, count: 0 },
    { id: 'cart', label: 'سبد خرید', icon: ShoppingCart, count: cartCount },
    { id: 'favorites', label: 'علاقمندی‌ها', icon: Heart, count: favoritesCount },
    { id: 'about', label: 'درباره ما', icon: Info, count: 0 },
    { id: 'profile', label: 'پروفایل', icon: User, count: 0 },
  ];

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:block border-b bg-background/95 backdrop-blur">
        <div className="container px-4">
          <div className="flex items-center justify-center gap-8 py-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full transition-all hover-scale ${
                    isActive
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'hover:bg-accent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                  {item.count > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-xs font-bold text-white flex items-center justify-center">
                      {item.count > 99 ? '99+' : item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 backdrop-blur">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all ${
                  isActive
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className={`h-6 w-6 transition-transform ${isActive ? 'scale-110' : ''}`} />
                <span className="text-xs font-medium mt-1">{item.label}</span>
                {item.count > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-xs font-bold text-white flex items-center justify-center animate-scale-in">
                    {item.count > 99 ? '99+' : item.count}
                  </span>
                )}
                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-primary rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
