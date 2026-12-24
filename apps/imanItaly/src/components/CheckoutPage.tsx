import { FormEvent, useState } from "react";
import { CartItem, syncCart } from "../api/cart";
import PriceSummary from "./PriceSummary";
import { CheckoutData, createOrder } from "../api/orders";

interface CheckoutPageProps {
  cartItems: CartItem[];
  onPageChange: (page: string) => void;
}

const FIELDS: { name: keyof CheckoutData; label: string; pattern?: string }[] =
  [
    { name: "full_name", label: "نام و نام خانوادگی" },
    { name: "phone", label: "شماره موبایل", pattern: "09[0-9]{9}" },
    { name: "province", label: "استان" },
    { name: "city", label: "شهر" },
    { name: "address", label: "آدرس کامل" },
    { name: "postal_code", label: "کد پستی (۱۰ رقم)", pattern: "[0-9]{10}" },
    { name: "note", label: "توضیحات (اختیاری)" },
  ];

// اعداد فارسی و عربی را به انگلیسی تبدیل می‌کند
const toEnglishDigits = (s: string) =>
  s.replace(/[۰-۹٠-٩]/g, (d) =>
    String(
      "۰۱۲۳۴۵۶۷۸۹".indexOf(d) >= 0
        ? "۰۱۲۳۴۵۶۷۸۹".indexOf(d)
        : "٠١٢٣٤٥٦٧٨٩".indexOf(d),
    ),
  );

const CheckoutPage = ({ cartItems, onPageChange }: CheckoutPageProps) => {
  const [form, setForm] = useState<CheckoutData>({
    full_name: "",
    phone: "",
    province: "",
    city: "",
    address: "",
    postal_code: "",
    note: "",
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      await syncCart(cartItems);
      const order = await createOrder(form);
      window.location.assign(order.payment_url); // انتقال به درگاه زیبال
    } catch (err) {
      setError((err as Error).message);
      setSending(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-2xl font-bold mb-6">سبد خرید خالی است</p>
        <button
          onClick={() => onPageChange("home")}
          className="bg-primary text-primary-foreground px-8 py-3 rounded-lg"
        >
          بازگشت به خانه
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8"
    >
      <div className="lg:col-span-2 bg-card border rounded-xl p-6 space-y-4">
        <h1 className="text-2xl font-bold">اطلاعات ارسال</h1>
        {FIELDS.map((f) => (
          <label key={f.name} className="block">
            <span className="block mb-1 text-sm">{f.label}</span>
            <input
              value={form[f.name]}
              pattern={f.pattern}
              required={f.name !== "note"}
              onChange={(e) =>
                setForm({ ...form, [f.name]: toEnglishDigits(e.target.value) })
              }
              className="w-full rounded-lg border bg-background p-3"
            />
          </label>
        ))}
      </div>

      <div className="bg-card border rounded-xl p-6 h-fit space-y-3">
        <h2 className="font-bold text-xl">خلاصه سفارش</h2>
        {cartItems.map((i) => (
          <div key={i.id} className="flex justify-between gap-2 text-sm">
            <span>
              {[i.name, i.color, i.size].filter(Boolean).join(" - ")} ×{" "}
              {i.quantity.toLocaleString("fa-IR")}
            </span>
            <span>{(i.price * i.quantity).toLocaleString("fa-IR")}</span>
          </div>
        ))}
        <hr />
        <PriceSummary items={cartItems} />
        <p className="text-sm text-muted-foreground">روش پرداخت: درگاه زیبال</p>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <button
          disabled={sending}
          className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-bold disabled:opacity-50"
        >
          {sending ? "در حال انتقال به درگاه..." : "پرداخت آنلاین"}
        </button>
        <button
          type="button"
          onClick={() => onPageChange("cart")}
          className="w-full text-primary"
        >
          بازگشت به سبد
        </button>
      </div>
    </form>
  );
};

export default CheckoutPage;
