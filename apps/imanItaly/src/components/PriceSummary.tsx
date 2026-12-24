import type { CartItem } from "../api/cart";

const toman = (n: number) => `${n.toLocaleString("fa-IR")} تومان`;

const PriceSummary = ({ items }: { items: CartItem[] }) => {
  const original = items.reduce(
    (sum, i) => sum + i.originalPrice * i.quantity,
    0,
  );
  const final = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = original - final;

  return (
    <div className="space-y-2">
      <div className="flex justify-between">
        <span>قیمت کالاها:</span>
        <span
          className={discount > 0 ? "line-through text-muted-foreground" : ""}
        >
          {toman(original)}
        </span>
      </div>
      {discount > 0 && (
        <div className="flex justify-between text-red-500">
          <span>تخفیف:</span>
          <span>{toman(discount)}</span>
        </div>
      )}
      <hr className="border-border" />
      <div className="flex justify-between text-lg font-bold text-primary">
        <span>قیمت نهایی:</span>
        <span>{toman(final)}</span>
      </div>
    </div>
  );
};

export default PriceSummary;
