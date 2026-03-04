import React, { useState, useMemo } from 'react';
import { Table, Tag, Input, Select, Button, Modal, Form, InputNumber } from 'antd';
import useProductModel from '@/models/product';
import { Product } from '@/data/products';

const { Option } = Select;

const ProductsPage: React.FC = () => {
  const { products, updateProduct } = useProductModel();
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const [editModal, setEditModal] = useState<{visible: boolean; product: Product | null}>({ visible: false, product: null });

  const filtered = useMemo(() => {
    return products.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (filterCategory ? p.category === filterCategory : true)
    );
  }, [products, search, filterCategory]);

  const getStatusTag = (q: number) => {
    if (q === 0) return <Tag color="red">Hết hàng</Tag>;
    if (q <= 10) return <Tag color="orange">Sắp hết</Tag>;
    return <Tag color="green">Còn hàng</Tag>;
  };

  const handleEdit = (product: Product) => {
    setEditModal({ visible: true, product });
  };

  const handleSave = (values: Omit<Product, 'id'>) => {
    if (!editModal.product) return;
    updateProduct({ ...editModal.product, ...values });
    setEditModal({ visible: false, product: null });
  };

  const columns = [
    { title: 'STT', render: (_text: any, _record: Product, index: number) => index + 1 },
    { title: 'Tên sản phẩm', dataIndex: 'name', sorter: (a: Product, b: Product) => a.name.localeCompare(b.name) },
    { title: 'Danh mục', dataIndex: 'category', filters: Array.from(new Set(products.map(p => p.category))).map(c => ({ text: c, value: c })), onFilter: (value: string | number | boolean, record: Product) => record.category === value },
    { title: 'Giá', dataIndex: 'price', sorter: (a: Product, b: Product) => a.price - b.price, render: (v: number) => v.toLocaleString() + '₫' },
    { title: 'Số lượng', dataIndex: 'quantity', sorter: (a: Product, b: Product) => a.quantity - b.quantity },
    { title: 'Trạng thái', render: (_: any, record: Product) => getStatusTag(record.quantity) },
    { title: 'Thao tác', render: (_: any, record: Product) => <Button onClick={() => handleEdit(record)}>Sửa</Button> },
  ];

  return (
    <>
      <Input.Search placeholder="Tìm kiếm sản phẩm" value={search} onChange={e => setSearch(e.target.value)} style={{ width: 200, marginBottom: 10 }} />
      <Select placeholder="Chọn danh mục" value={filterCategory} onChange={v => setFilterCategory(v)} style={{ width: 150, marginLeft: 10 }}>
        <Option value="">Tất cả</Option>
        {Array.from(new Set(products.map(p => p.category))).map(c => <Option key={c} value={c}>{c}</Option>)}
      </Select>
      <Table columns={columns} dataSource={filtered} rowKey="id" pagination={{ pageSize: 5 }} />

      <Modal visible={editModal.visible} title="Sửa sản phẩm" onCancel={() => setEditModal({ visible: false, product: null })} footer={null}>
        <Form<Product> initialValues={editModal.product || undefined} onFinish={handleSave} layout="vertical">
          <Form.Item name="name" label="Tên sản phẩm" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="category" label="Danh mục" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Giá" rules={[{ required: true, type: 'number', min: 0 }]}>
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item name="quantity" label="Số lượng" rules={[{ required: true, type: 'number', min: 0 }]}>
            <InputNumber style={{ width: '100%' }} min={0} />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit">Lưu</Button>
          </Form.Item>
        </Form>
      </Modal>
    </>
  );
};

export default ProductsPage;
