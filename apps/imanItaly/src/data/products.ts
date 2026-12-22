
import { Product } from '../components/ProductCard';

export const products: Product[] = [
  {
    id: 1,
    name: 'تیشرت کلاسیک مردانه',
    price: 89000,
    originalPrice: 120000,
    category: 'تیشرت',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1503341338985-c4041ad59414?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop'
    ],
    rating: 4.5,
    isOnSale: true,
    isBestSeller: true,
    colors: [
      { name: 'مشکی', value: '#000000' },
      { name: 'سفید', value: '#FFFFFF' },
      { name: 'آبی', value: '#3B82F6' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'تیشرت کلاسیک مردانه با کیفیت عالی و طراحی مدرن. مناسب برای استفاده روزانه و مهمانی‌ها.',
    material: 'پنبه ۱۰۰٪'
  },
  {
    id: 2,
    name: 'شلوار جین آبی',
    price: 150000,
    category: 'شلوار',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop'
    ],
    rating: 4.3,
    isBestSeller: true,
    colors: [
      { name: 'آبی تیره', value: '#1E3A8A' },
      { name: 'آبی روشن', value: '#3B82F6' },
      { name: 'مشکی', value: '#000000' }
    ],
    sizes: ['30', '32', '34', '36', '38'],
    description: 'شلوار جین با برش مدرن و کیفیت بالا. مناسب برای استایل‌های مختلف.',
    material: 'دنیم و الاستان'
  },
  {
    id: 3,
    name: 'کمربند چرمی قهوه‌ای',
    price: 75000,
    originalPrice: 95000,
    category: 'کمربند',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1624823183493-ed5832c0b147?w=400&h=400&fit=crop'
    ],
    rating: 4.7,
    isOnSale: true,
    colors: [
      { name: 'قهوه‌ای', value: '#8B4513' },
      { name: 'مشکی', value: '#000000' },
      { name: 'عسلی', value: '#D2691E' }
    ],
    sizes: ['85', '90', '95', '100', '110'],
    description: 'کمربند چرمی اصل با کیفیت عالی و طراحی کلاسیک.',
    material: 'چرم طبیعی'
  },
  {
    id: 4,
    name: 'تیشرت اسپرت سفید',
    price: 65000,
    category: 'تیشرت',
    image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400&h=400&fit=crop'
    ],
    rating: 4.2,
    colors: [
      { name: 'سفید', value: '#FFFFFF' },
      { name: 'طوسی', value: '#6B7280' }
    ],
    sizes: ['M', 'L', 'XL'],
    description: 'تیشرت اسپرت راحت و تنفس‌پذیر.',
    material: 'پلی‌استر و پنبه'
  },
  {
    id: 5,
    name: 'شلوار کتان کرم',
    price: 95000,
    originalPrice: 130000,
    category: 'شلوار',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop',
    rating: 4.4,
    isOnSale: true,
    colors: [
      { name: 'کرم', value: '#F5F5DC' },
      { name: 'بژ', value: '#F5F5DC' }
    ],
    sizes: ['30', '32', '34', '36'],
    description: 'شلوار کتان مناسب فصل تابستان.',
    material: 'کتان خالص'
  },
  {
    id: 6,
    name: 'کمربند اسپرت مشکی',
    price: 55000,
    category: 'کمربند',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
    rating: 4.1,
    colors: [
      { name: 'مشکی', value: '#000000' }
    ],
    sizes: ['85', '90', '95', '100'],
    description: 'کمربند اسپرت مقاوم و سبک.',
    material: 'چرم مصنوعی'
  },
];
