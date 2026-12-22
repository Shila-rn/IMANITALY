
import { useState } from 'react';
import { ArrowRight, Package, Calendar, MapPin, Eye } from 'lucide-react';

interface OrderItem {
  id: number;
  name: string;
  image: string;
  quantity: number;
  price: number;
  color?: string;
  size?: string;
}

interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  items: OrderItem[];
  address: string;
  trackingCode?: string;
}

interface OrderHistoryPageProps {
  onBack: () => void;
}

const OrderHistoryPage = ({ onBack }: OrderHistoryPageProps) => {
  const [orders] = useState<Order[]>([
    {
      id: 'ORD-001',
      date: '۱۴۰۳/۰۵/۱۵',
      status: 'delivered',
      total: 340000,
      trackingCode: 'TRK123456789',
      address: 'تهران، خیابان ولیعصر، کوچه شهید احمدی، پلاک ۱۲',
      items: [
        {
          id: 1,
          name: 'تیشرت کلاسیک مردانه',
          image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=400&fit=crop',
          quantity: 2,
          price: 89000,
          color: 'مشکی',
          size: 'L',
        },
        {
          id: 2,
          name: 'شلوار جین آبی',
          image: 'https://images.unsplash.com/photo-1721322800607-8c38375eef04?w=400&h=400&fit=crop',
          quantity: 1,
          price: 150000,
          color: 'آبی تیره',
          size: '32',
        },
      ],
    },
    {
      id: 'ORD-002',
      date: '۱۴۰۳/۰۵/۱۰',
      status: 'shipped',
      total: 75000,
      trackingCode: 'TRK987654321',
      address: 'تهران، خیابان ولیعصر، کوچه شهید احمدی، پلاک ۱۲',
      items: [
        {
          id: 3,
          name: 'کمربند چرمی قهوه‌ای',
          image: 'https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=400&h=400&fit=crop',
          quantity: 1,
          price: 75000,
          color: 'قهوه‌ای',
          size: '90',
        },
      ],
    },
  ]);

  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'text-yellow-600 bg-yellow-50';
      case 'processing':
        return 'text-blue-600 bg-blue-50';
      case 'shipped':
        return 'text-purple-600 bg-purple-50';
      case 'delivered':
        return 'text-green-600 bg-green-50';
      case 'cancelled':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'در انتظار پردازش';
      case 'processing':
        return 'در حال پردازش';
      case 'shipped':
        return 'ارسال شده';
      case 'delivered':
        return 'تحویل داده شده';
      case 'cancelled':
        return 'لغو شده';
      default:
        return 'نامشخص';
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fa-IR').format(price) + ' تومان';
  };

  if (selectedOrder) {
    return (
      <div className="max-w-4xl mx-auto animate-fade-in">
        <div className="bg-card border rounded-xl p-6 card-shadow">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={() => setSelectedOrder(null)}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
            <h1 className="text-2xl font-bold">جزئیات سفارش {selectedOrder.id}</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-4">
              <div>
                <span className="text-sm text-muted-foreground">تاریخ سفارش:</span>
                <p className="font-medium">{selectedOrder.date}</p>
              </div>
              <div>
                <span className="text-sm text-muted-foreground">وضعیت:</span>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                  {getStatusText(selectedOrder.status)}
                </span>
              </div>
              {selectedOrder.trackingCode && (
                <div>
                  <span className="text-sm text-muted-foreground">کد پیگیری:</span>
                  <p className="font-medium">{selectedOrder.trackingCode}</p>
                </div>
              )}
            </div>
            <div>
              <span className="text-sm text-muted-foreground">آدرس تحویل:</span>
              <p className="font-medium">{selectedOrder.address}</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold">اقلام سفارش</h3>
            {selectedOrder.items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium">{item.name}</h4>
                  <div className="text-sm text-muted-foreground">
                    {item.color && <span>رنگ: {item.color}</span>}
                    {item.size && <span className="mr-4">سایز: {item.size}</span>}
                  </div>
                  <p className="text-sm">تعداد: {item.quantity}</p>
                </div>
                <div className="text-left">
                  <p className="font-semibold">{formatPrice(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 mt-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold">مجموع:</span>
              <span className="text-xl font-bold text-primary">
                {formatPrice(selectedOrder.total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-card border rounded-xl p-6 card-shadow">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-accent transition-colors"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
          <h1 className="text-2xl font-bold">تاریخچه سفارشات</h1>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="border rounded-lg p-4 hover:bg-accent/50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <Package className="h-5 w-5 text-primary" />
                  <div>
                    <h3 className="font-semibold">سفارش {order.id}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{order.date}</span>
                    </div>
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-semibold">{formatPrice(order.total)}</p>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                    {getStatusText(order.status)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="truncate">{order.address}</span>
                </div>
                <button
                  onClick={() => setSelectedOrder(order)}
                  className="flex items-center gap-2 text-primary hover:underline text-sm"
                >
                  <Eye className="h-4 w-4" />
                  مشاهده جزئیات
                </button>
              </div>
            </div>
          ))}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">هنوز سفارشی ثبت نکرده‌اید</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderHistoryPage;
