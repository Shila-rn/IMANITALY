
import { useState } from 'react';
import { ArrowRight, MapPin, Plus, Edit, Trash2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

interface Address {
  id: number;
  title: string;
  fullAddress: string;
  city: string;
  postalCode: string;
  isDefault: boolean;
}

interface AddressesPageProps {
  onBack: () => void;
}

const AddressesPage = ({ onBack }: AddressesPageProps) => {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      title: 'خانه',
      fullAddress: 'تهران، خیابان ولیعصر، کوچه شهید احمدی، پلاک ۱۲',
      city: 'تهران',
      postalCode: '1234567890',
      isDefault: true,
    },
  ]);
  
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    fullAddress: '',
    city: '',
    postalCode: '',
  });
  
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.fullAddress || !formData.city || !formData.postalCode) {
      toast({
        title: 'خطا',
        description: 'لطفاً تمام فیلدها را پر کنید',
        variant: 'destructive',
      });
      return;
    }

    if (editingAddress) {
      setAddresses(prev => prev.map(addr => 
        addr.id === editingAddress.id 
          ? { ...addr, ...formData }
          : addr
      ));
      toast({
        title: 'بروزرسانی موفق',
        description: 'آدرس با موفقیت بروزرسانی شد',
      });
    } else {
      const newAddress: Address = {
        id: Date.now(),
        ...formData,
        isDefault: addresses.length === 0,
      };
      setAddresses(prev => [...prev, newAddress]);
      toast({
        title: 'افزودن موفق',
        description: 'آدرس جدید با موفقیت اضافه شد',
      });
    }

    setFormData({ title: '', fullAddress: '', city: '', postalCode: '' });
    setShowAddForm(false);
    setEditingAddress(null);
  };

  const handleDelete = (id: number) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
    toast({
      title: 'حذف موفق',
      description: 'آدرس با موفقیت حذف شد',
    });
  };

  const handleEdit = (address: Address) => {
    setEditingAddress(address);
    setFormData({
      title: address.title,
      fullAddress: address.fullAddress,
      city: address.city,
      postalCode: address.postalCode,
    });
    setShowAddForm(true);
  };

  const setAsDefault = (id: number) => {
    setAddresses(prev => prev.map(addr => ({
      ...addr,
      isDefault: addr.id === id,
    })));
    toast({
      title: 'تنظیم موفق',
      description: 'آدرس پیش‌فرض تغییر کرد',
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="bg-card border rounded-xl p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
            <h1 className="text-2xl font-bold">آدرس‌های من</h1>
          </div>
          <button
            onClick={() => {
              setShowAddForm(true);
              setEditingAddress(null);
              setFormData({ title: '', fullAddress: '', city: '', postalCode: '' });
            }}
            className="bg-primary text-primary-foreground rounded-lg px-4 py-2 font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            افزودن آدرس
          </button>
        </div>

        {showAddForm && (
          <div className="mb-6 p-4 border rounded-lg bg-muted/50">
            <h3 className="text-lg font-semibold mb-4">
              {editingAddress ? 'ویرایش آدرس' : 'افزودن آدرس جدید'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">عنوان آدرس</Label>
                  <Input
                    id="title"
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="خانه، محل کار، ..."
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">شهر</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
                    placeholder="تهران"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="fullAddress">آدرس کامل</Label>
                <Input
                  id="fullAddress"
                  value={formData.fullAddress}
                  onChange={(e) => setFormData(prev => ({ ...prev, fullAddress: e.target.value }))}
                  placeholder="خیابان، کوچه، پلاک"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="postalCode">کد پستی</Label>
                <Input
                  id="postalCode"
                  value={formData.postalCode}
                  onChange={(e) => setFormData(prev => ({ ...prev, postalCode: e.target.value }))}
                  placeholder="1234567890"
                />
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-primary text-primary-foreground rounded-lg px-4 py-2 font-medium hover:bg-primary/90 transition-colors"
                >
                  {editingAddress ? 'بروزرسانی' : 'افزودن'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm(false);
                    setEditingAddress(null);
                  }}
                  className="border border-border rounded-lg px-4 py-2 font-medium hover:bg-accent transition-colors"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="space-y-4">
          {addresses.map((address) => (
            <div key={address.id} className="border rounded-lg p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-semibold">{address.title}</span>
                    {address.isDefault && (
                      <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded">
                        پیش‌فرض
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">
                    {address.fullAddress}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {address.city} - کد پستی: {address.postalCode}
                  </p>
                </div>
                <div className="flex gap-2">
                  {!address.isDefault && (
                    <button
                      onClick={() => setAsDefault(address.id)}
                      className="text-xs text-primary hover:underline"
                    >
                      انتخاب به عنوان پیش‌فرض
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(address)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(address.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {addresses.length === 0 && (
          <div className="text-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">هنوز آدرسی اضافه نکرده‌اید</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddressesPage;
