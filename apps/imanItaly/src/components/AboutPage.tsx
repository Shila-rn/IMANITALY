import { ArrowRight, Phone, MapPin, Mail } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

interface AboutPageProps {
  onBack: () => void;
}

const AboutPage = ({ onBack }: AboutPageProps) => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={onBack}
          className="h-10 w-10 rounded-lg border bg-card hover:bg-accent transition-colors flex items-center justify-center hover-scale"
          aria-label="بازگشت"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
        <h1 className="text-2xl font-bold">درباره ما</h1>
      </div>

      <div className="space-y-8">
        {/* Logo Section */}
        <div className="bg-card rounded-lg p-6 border">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-muted rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-center justify-center">
                <ImagePlaceholder
                  src="/placeholder-logo.png"
                  alt="لوگو فروشگاه"
                  className="w-16 h-16 text-muted-foreground/50"
                />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold mb-2">پوشاک مردانه</h2>
              <p className="text-muted-foreground">
                ارائه‌دهنده بهترین و با کیفیت‌ترین پوشاک مردانه
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-lg font-semibold mb-4">اطلاعات تماس</h3>
          <div className="space-y-4">
            {/* Phone */}
            <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">شماره تماس</p>
                <p className="font-medium object-left">09933206791</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 p-3 bg-background rounded-lg">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center mt-0.5">
                <MapPin className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">آدرس مغازه</p>
                <p className="font-medium leading-relaxed">
                  شیراز بلوار بوستان نبش کوچه 35
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 p-3 bg-background rounded-lg">
              <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ایمیل</p>
                <p className="font-medium">imanitalyy.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-lg font-semibold mb-4">ساعات کاری</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-background rounded-lg">
              <p className="text-sm text-muted-foreground">شنبه تا چهارشنبه</p>
              <p className="font-medium">10:00 - 23:00</p>
            </div>
            <div className="p-3 bg-background rounded-lg">
              <p className="text-sm text-muted-foreground">پنج‌شنبه</p>
              <p className="font-medium">11:00 - 22:00</p>
            </div>
            <div className="p-3 bg-background rounded-lg">
              <p className="text-sm text-muted-foreground">جمعه</p>
              <p className="font-medium">تعطیل</p>
            </div>
          </div>
        </div>

        {/* About Text */}
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-lg font-semibold mb-4">درباره فروشگاه</h3>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              فروشگاه پوشاک مردانه ما با بیش از ۱۰ سال تجربه در زمینه ارائه
              لباس‌های با کیفیت و مدرن، به دنبال رضایت مشتریان عزیز خود است.
            </p>
            <p>
              ما طیف وسیعی از محصولات شامل تی‌شرت، شلوار، کمربند و سایر لوازم
              پوشاک مردانه را با بهترین کیفیت و قیمت مناسب ارائه می‌دهیم.
            </p>
            <p>
              هدف ما ارائه بهترین خدمات و کیفیت به مشتریان گرامی است تا بتوانید
              بهترین انتخاب را برای استایل خود داشته باشید.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
