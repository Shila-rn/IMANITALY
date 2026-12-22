
import { User, Heart, ShoppingCart, MapPin, Package, LogOut, Edit } from 'lucide-react';

interface ProfilePageProps {
  cartCount: number;
  favoritesCount: number;
  userInfo: {
    name: string;
    phone: string;
    email: string;
  };
  onEditProfile: () => void;
  onViewAddresses: () => void;
  onViewOrderHistory: () => void;
  onSignOut?: () => void;
}

const ProfilePage = ({ 
  cartCount, 
  favoritesCount, 
  userInfo, 
  onEditProfile, 
  onViewAddresses, 
  onViewOrderHistory,
  onSignOut 
}: ProfilePageProps) => {
  const menuItems = [
    {
      icon: Edit,
      title: 'ویرایش پروفایل',
      description: 'ویرایش اطلاعات شخصی',
      onClick: onEditProfile,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Package,
      title: 'تاریخچه سفارشات',
      description: 'مشاهده سفارشات قبلی',
      onClick: onViewOrderHistory,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: MapPin,
      title: 'آدرس‌های من',
      description: 'مدیریت آدرس‌های تحویل',
      onClick: onViewAddresses,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      {/* Profile Header */}
      <div className="bg-card border rounded-xl p-6 mb-6 card-shadow">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <User className="h-8 w-8 text-primary" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{userInfo.name}</h1>
            <p className="text-muted-foreground">{userInfo.email}</p>
            {userInfo.phone && (
              <p className="text-sm text-muted-foreground">{userInfo.phone}</p>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-card border rounded-xl p-6 card-shadow">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center">
              <Heart className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{favoritesCount}</h3>
              <p className="text-muted-foreground">علاقمندی‌ها</p>
            </div>
          </div>
        </div>

        <div className="bg-card border rounded-xl p-6 card-shadow">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-blue-50 flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{cartCount}</h3>
              <p className="text-muted-foreground">اقلام سبد خرید</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3 mb-6">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={index}
              onClick={item.onClick}
              className="w-full bg-card border rounded-xl p-4 hover:bg-accent transition-colors text-right card-shadow hover-scale"
            >
              <div className="flex items-center gap-4">
                <div className={`h-12 w-12 rounded-full ${item.bgColor} flex items-center justify-center`}>
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Sign Out */}
      {onSignOut && (
        <button
          onClick={onSignOut}
          className="w-full bg-card border rounded-xl p-4 hover:bg-red-50 transition-colors text-right card-shadow hover-scale text-red-600"
        >
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-red-50 flex items-center justify-center">
              <LogOut className="h-6 w-6 text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold">خروج از حساب</h3>
              <p className="text-sm text-muted-foreground">خروج از حساب کاربری</p>
            </div>
          </div>
        </button>
      )}
    </div>
  );
};

export default ProfilePage;
