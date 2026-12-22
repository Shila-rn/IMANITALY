
import { Search, ShoppingCart, Sun, Moon, User } from 'lucide-react';

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
  cartCount: number;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCartClick: () => void;
  onUserClick: () => void;
  userName?: string;
}

const Header = ({ 
  isDark, 
  onThemeToggle, 
  cartCount, 
  searchQuery, 
  onSearchChange, 
  onCartClick, 
  onUserClick,
  userName 
}: HeaderProps) => {
  return (
    <header className="bg-card border-b sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-card/90">
      <div className="container px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">پ</span>
            </div>
            <h1 className="font-bold text-xl hidden sm:block">پوشاک مردانه</h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="جستجو محصولات..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pr-10 pl-4 py-2 bg-background border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <button
              onClick={onThemeToggle}
              className="h-10 w-10 rounded-lg border bg-background hover:bg-accent transition-colors flex items-center justify-center hover-scale"
              aria-label="تغییر تم"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative h-10 w-10 rounded-lg border bg-background hover:bg-accent transition-colors flex items-center justify-center hover-scale"
              aria-label="سبد خرید"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-scale-in">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* User */}
            <button
              onClick={onUserClick}
              className="h-10 w-10 rounded-lg border bg-background hover:bg-accent transition-colors flex items-center justify-center hover-scale"
              aria-label="حساب کاربری"
            >
              <User className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
