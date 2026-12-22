import { Minus, Plus, X, ShoppingCart } from 'lucide-react';
import { Product } from './ProductCard';

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveFromCart: (id: number) => void;
  onPageChange: (page: string) => void;
}

const CartPage = ({ cartItems, onUpdateQuantity, onRemoveFromCart, onPageChange }: CartPageProps) => {
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <div className="max-w-md mx-auto">
          <div className="h-32 w-32 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-4">سبد خرید شما خالی است</h2>
          <p className="text-muted-foreground mb-6">
            هنوز محصولی به سبد خرید خود اضافه نکرده‌اید.
          </p>
          <button
            onClick={() => onPageChange('products')}
            className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors hover-scale"
          >
            شروع خرید
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h1 className="text-3xl font-bold mb-8">سبد خرید</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="bg-card border rounded-xl p-4 card-shadow">
              <div className="flex gap-4">
                {/* Product Image */}
                <div className="h-24 w-24 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-lg line-clamp-2">{item.name}</h3>
                      {(item.selectedColor || item.selectedSize) && (
                        <div className="text-sm text-muted-foreground mt-1">
                          {item.selectedColor && <span>رنگ: {item.selectedColor}</span>}
                          {item.selectedColor && item.selectedSize && <span> • </span>}
                          {item.selectedSize && <span>سایز: {item.selectedSize}</span>}
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => onRemoveFromCart(item.id)}
                      className="text-red-500 hover:text-red-700 p-1 hover-scale"
                      aria-label="حذف از سبد خرید"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                        className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-accent transition-colors hover-scale"
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="font-medium min-w-[2rem] text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="h-8 w-8 rounded-full border flex items-center justify-center hover:bg-accent transition-colors hover-scale"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-left">
                      <div className="font-bold text-lg text-primary">
                        {(item.price * item.quantity).toLocaleString('fa-IR')} تومان
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {item.price.toLocaleString('fa-IR')} × {item.quantity}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-card border rounded-xl p-6 card-shadow sticky top-24">
            <h3 className="font-bold text-xl mb-4">خلاصه سفارش</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span>تعداد اقلام:</span>
                <span className="font-medium">{cartItems.length} محصول</span>
              </div>
              
              <div className="flex justify-between">
                <span>مجموع کل:</span>
                <span className="font-medium">{cartItems.reduce((sum, item) => sum + item.quantity, 0)} عدد</span>
              </div>
              
              <hr className="border-border" />
              
              <div className="flex justify-between text-lg font-bold text-primary">
                <span>قیمت نهایی:</span>
                <span>{totalPrice.toLocaleString('fa-IR')} تومان</span>
              </div>
            </div>

            <button className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors hover-scale mb-3">
              ادامه خرید
            </button>
            
            <button
              onClick={() => onPageChange('products')}
              className="w-full border border-primary text-primary py-3 rounded-lg font-medium hover:bg-primary/5 transition-colors"
            >
              ادامه خرید
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
