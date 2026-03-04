 import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Tag } from 'antd';
import useProductModel from '@/models/product';
import useOrderModel from '@/models/order';
import { Order, OrderStatus } from '@/data/orders';

const { Option } = Select;

const OrdersPage: React.FC = () => {
  const { products } = useProductModel();
  const { orders, addOrder, updateOrderStatus } = useOrderModel(products, () => {});

  const [form] = Form.useForm();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Tạo mã đơn tự động
  const createOrderId = () => `DH${String(orders.length + 1).padStart(3, '0')}`;

  // Thêm đơn hàng mới
  const handleAddOrder = () => {
    form.validateFields().then(values => {
      const product = products.find(p => p.id === values.productId)!;
      const totalAmount = product.price * values.quantity;

      const newOrder: Order = {
        id: createOrderId(),
        customerName: values.customerName,
        phone: values.phone,
        address: values.address,
        products: [{ productId: product.id, productName: product.name, quantity: values.quantity, price: product.price }],
        totalAmount,
        status: 'Chờ xử lý',
        createdAt: new Date().toISOString().split('T')[0],
      };

      addOrder(newOrder);
      setModalOpen(false);
      form.resetFields();
    });
  };

  const statusColor = (status: OrderStatus) => {
    switch (status) {
      case 'Chờ xử lý': return 'orange';
      case 'Đang giao': return 'blue';
      case 'Hoàn thành': return 'green';
      case 'Đã hủy': return 'red';
      default: return 'gray';
    }
  };

  const columns = [
    { title: 'Mã đơn', dataIndex: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName' },
    { title: 'Số sản phẩm', render: (_: any, record: Order) => record.products.length },
    { title: 'Tổng tiền', dataIndex: 'totalAmount', render: (v: number) => v.toLocaleString() + '₫' },
    {
      title: 'Trạng thái',
      render: (_: any, record: Order) => (
        <Select value={record.status} onChange={(v: OrderStatus) => updateOrderStatus(record.id, v)} style={{ width: 120 }}>
          {['Chờ xử lý', 'Đang giao', 'Hoàn thành', 'Đã hủy'].map(s => <Option key={s} value={s}>{s}</Option>)}
        </Select>
      ),
    },
    {
      title: 'Chi tiết',
      render: (_: any, record: Order) => <Button size="small" onClick={() => setSelectedOrder(record)}>Xem</Button>,
    },
  ];

  return (
    <div>
      <Button type="primary" style={{ marginBottom: 10 }} onClick={() => setModalOpen(true)}>Tạo đơn hàng</Button>

      <Table columns={columns} dataSource={orders} rowKey="id" />

      {/* Modal tạo đơn hàng */}
      <Modal visible={modalOpen} title="Tạo đơn hàng" onCancel={() => setModalOpen(false)} onOk={handleAddOrder}>
        <Form form={form} layout="vertical">
          <Form.Item name="customerName" label="Tên khách hàng" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="phone" label="Số điện thoại" rules={[{ required: true, pattern: /^\d{10,11}$/ }]}>
            <Input />
          </Form.Item>
          <Form.Item name="address" label="Địa chỉ" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="productId" label="Chọn sản phẩm" rules={[{ required: true }]}>
            <Select placeholder="Chọn sản phẩm">
              {products.map(p => (
                <Option key={p.id} value={p.id}>{p.name} ({p.quantity} còn)</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="quantity" label="Số lượng" rules={[{ required: true, type: 'number', min: 1 }]}>
            <InputNumber min={1} />
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal xem chi tiết */}
      <Modal visible={!!selectedOrder} title={`Chi tiết ${selectedOrder?.id}`} footer={null} onCancel={() => setSelectedOrder(null)}>
        {selectedOrder && (
          <div>
            <p><b>Khách hàng:</b> {selectedOrder.customerName}</p>
            <p><b>Điện thoại:</b> {selectedOrder.phone}</p>
            <p><b>Địa chỉ:</b> {selectedOrder.address}</p>
            <p><b>Ngày tạo:</b> {selectedOrder.createdAt}</p>
            <p><b>Sản phẩm:</b> {selectedOrder.products[0].productName} x {selectedOrder.products[0].quantity}</p>
            <p><b>Tổng tiền:</b> {selectedOrder.totalAmount.toLocaleString()}₫</p>
            <Tag color={statusColor(selectedOrder.status)}>{selectedOrder.status}</Tag>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrdersPage;
