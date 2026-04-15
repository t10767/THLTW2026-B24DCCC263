import { useState, useEffect } from 'react';
import { Customer, initialCustomers } from '@/data/customers';
import { loadData, saveData } from '@/utils/storage';

export default function useCustomerModel() {
  const [customers, setCustomers] = useState<Customer[]>([]);

  useEffect(() => {
    const data = loadData<Customer[]>('customers');
    setCustomers(data && data.length > 0 ? data : initialCustomers);
  }, []);

  useEffect(() => {
    saveData('customers', customers);
  }, [customers]);

  return { customers, setCustomers };
}