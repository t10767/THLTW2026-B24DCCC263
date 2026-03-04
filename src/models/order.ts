import { useState, useEffect } from 'react';
import { Order, initialOrders, OrderStatus } from '@/data/orders';
import { Product } from '@/data/products';
import { loadData, saveData } from '@/utils/storage';

export default function useOrderModel(products: Product[], setProducts: (p: Product[]) => void) {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const data = loadData<Order[]>('orders');
    setOrders(data || initialOrders);
  }, []);

  useEffect(() => {
    saveData('orders', orders);
  }, [orders]);

  const addOrder = (order: Order) => {
    setOrders(prev => [...prev, order]);
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id !== orderId) return o;
        const prevStatus = o.status;

        // Trừ kho / hoàn kho
        if (prevStatus !== 'Hoàn thành' && status === 'Hoàn thành') {
          const newProducts = products.map(p => {
            const item = o.products.find(op => op.productId === p.id);
            if (item) return { ...p, quantity: p.quantity - item.quantity };
            return p;
          });
          setProducts(newProducts);
        } else if (prevStatus === 'Hoàn thành' && status === 'Đã hủy') {
          const newProducts = products.map(p => {
            const item = o.products.find(op => op.productId === p.id);
            if (item) return { ...p, quantity: p.quantity + item.quantity };
            return p;
          });
          setProducts(newProducts);
        }

        return { ...o, status };
      }),
    );
  };

  return { orders, setOrders, addOrder, updateOrderStatus };
}
