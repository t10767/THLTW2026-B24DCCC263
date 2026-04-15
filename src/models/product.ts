import { useState, useEffect } from 'react';
import { Product, initialProducts } from '@/data/products';
import { loadData, saveData } from '@/utils/storage';

export default function useProductModel() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const data = loadData<Product[]>('products');
    setProducts(data && data.length > 0 ? data : initialProducts);
  }, []);

  useEffect(() => {
    saveData('products', products);
  }, [products]);

  const updateProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? product : p));
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [...prev, product]);
  };

  return { products, setProducts, updateProduct, addProduct };
}
