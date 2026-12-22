
import { useState, useEffect } from 'react';
import { products } from '../data/products';
import { Product } from '../components/ProductCard';

export const useProducts = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return {
    products,
    loading,
    refetch: () => {},
  };
};
