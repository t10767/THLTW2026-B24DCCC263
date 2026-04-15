# So sánh Ant Design Form vs React Hook Form

## Ant Design Form (Cách đã sửa)

```typescript
import { Form, Input } from 'antd';
import { useState } from 'react';

const MyForm = () => {
  const [form] = Form.useForm();
  const [totalAmount, setTotalAmount] = useState(0);

  const calculateTotal = (products: any[]) => {
    return products?.reduce((sum, item) => {
      const product = products.find(p => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0) || 0;
  };

  const handleValuesChange = (changedValues: any, allValues: any) => {
    if (changedValues.products !== undefined || allValues.products) {
      setTotalAmount(calculateTotal(allValues.products));
    }
  };

  return (
    <Form form={form} onValuesChange={handleValuesChange}>
      {/* Form fields */}
      <div>Tổng tiền: {totalAmount}</div>
    </Form>
  );
};
```

## React Hook Form (Cách tương đương)

```typescript
import { useForm, useWatch } from 'react-hook-form';
import { useEffect, useState } from 'react';

const MyForm = () => {
  const { control, watch } = useForm();
  const [totalAmount, setTotalAmount] = useState(0);

  const watchedProducts = useWatch({
    control,
    name: 'products',
  });

  useEffect(() => {
    const total = watchedProducts?.reduce((sum, item) => {
      const product = products.find(p => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0) || 0;
    setTotalAmount(total);
  }, [watchedProducts]);

  // Hoặc dùng watch trực tiếp:
  // const watchedValues = watch();
  // useEffect(() => {
  //   const total = calculateTotal(watchedValues.products);
  //   setTotalAmount(total);
  // }, [watchedValues]);

  return (
    <form>
      {/* Form fields với register hoặc Controller */}
      <div>Tổng tiền: {totalAmount}</div>
    </form>
  );
};
```

## Sự khác biệt chính:

1. **Ant Design Form**: Dùng `onValuesChange` prop hoặc `Form.useWatch` hook
2. **React Hook Form**: Dùng `watch()` method hoặc `useWatch` hook
3. **Performance**: Cả hai đều re-render khi form values thay đổi
4. **Integration**: Ant Design Form tích hợp sẵn với các component UI, React Hook Form cần Controller wrapper</content>
<parameter name="filePath">c:\Users\Hp\baseltw\FORM_COMPARISON.md