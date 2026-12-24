import { Minus, Plus, X, ShoppingCart } from "lucide-react";
import type { CartItem } from "../api/cart";
import PriceSummary from "./PriceSummary";

interface CartPageProps {
  cartItems: CartItem[];
  error: string | null;
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemoveFromCart: (id: number) => void;
  onPageChange: (page: string) => void;
}

const CartPage = ({
  cartItems,
  error,
  onUpdateQuantity,
  onRemoveFromCart,
  onPageChange,
}: CartPageProps) => {
  const blocked = cartItems.some((i) => !i.isAvailable);

  if (error || cartItems.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <ShoppingCart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
        <p className="text-xl font-bold mb-6">
          {error ?? "سبد خرید شما خالی است"}
        </p>
        <button
          onClick={() => onPageChange("products")}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-bold"
        >
          مشاهده محصولات
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h1 className="text-3xl font-bold mb-8">سبد خرید</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-card border rounded-xl p-4 flex gap-4"
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.name}
                className="h-24 w-24 rounded-lg object-cover bg-muted"
              />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2">
                  <h3 className="font-bold">{item.name}</h3>
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="text-red-500"
                    aria-label="حذف"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  {[
                    item.color && `رنگ: ${item.color}`,
                    item.size && `سایز: ${item.size}`,
                  ]
                    .filter(Boolean)
                    .join(" • ")}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-40"
                      aria-label="کم کردن"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="min-w-[2rem] text-center">
                      {item.quantity.toLocaleString("fa-IR")}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.stock}
                      className="h-8 w-8 rounded-full border flex items-center justify-center disabled:opacity-40"
                      aria-label="زیاد کردن"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="text-left">
                    {item.originalPrice > item.price && (
                      <div className="text-sm line-through text-muted-foreground">
                        {(item.originalPrice * item.quantity).toLocaleString(
                          "fa-IR",
                        )}
                      </div>
                    )}
                    <div className="font-bold text-primary">
                      {(item.price * item.quantity).toLocaleString("fa-IR")}{" "}
                      تومان
                    </div>
                  </div>
                </div>
                {!item.isAvailable && (
                  <p className="text-sm text-red-500 mt-2">موجودی کافی نیست</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-card border rounded-xl p-6 h-fit">
          <div className="mb-6">
            <PriceSummary items={cartItems} />
          </div>
          <button
            onClick={() => onPageChange("checkout")}
            disabled={blocked}
            className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold mb-3 disabled:opacity-50"
          >
            ادامه و ثبت سفارش
          </button>
          <button
            onClick={() => onPageChange("products")}
            className="w-full border border-primary text-primary py-3 rounded-lg"
          >
            ادامه خرید
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
