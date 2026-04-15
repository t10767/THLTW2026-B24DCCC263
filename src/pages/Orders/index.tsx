import React, { useState, useMemo } from 'react';
import { Table, Button, Modal, Form, Input, Select, InputNumber, Tag, Space, Popconfirm, message, Card, Row, Col, Descriptions, Divider } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import useProductModel from '@/models/product';
import useOrderModel from '@/models/order';
import useCustomerModel from '@/models/customer';
import { Order, OrderStatus, initialOrders } from '@/data/orders';
import { initialCustomers } from '@/data/customers';
import { initialProducts } from '@/data/products';

const { Option } = Select;

const OrdersPage: React.FC = () => {
  const { products, setProducts } = useProductModel();
  const { customers, setCustomers } = useCustomerModel();
  const { orders, setOrders, addOrder, updateOrder, updateOrderStatus } = useOrderModel(products, setProducts);

  const [form] = Form.useForm();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [sortField, setSortField] = useState<'createdAt' | 'totalAmount'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'ascend' | 'descend'>('descend');
  const [totalAmount, setTotalAmount] = useState(0);

  // Hàm tính tổng tiền từ products trong form
  const calculateTotalFromForm = (orderProducts: any[]) => {
    if (!orderProducts || !Array.isArray(orderProducts)) return 0;
    return orderProducts.reduce((sum: number, item: any) => {
      if (item && item.productId && item.quantity) {
        const product = products.find(p => p.id === item.productId);
        return sum + (product ? product.price * item.quantity : 0);
      }
      return sum;
    }, 0);
  };

  // Theo dõi thay đổi form để tính tổng tiền
  const handleFormValuesChange = (changedValues: any, allValues: any) => {
    if (changedValues.products !== undefined || allValues.products) {
      const total = calculateTotalFromForm(allValues.products);
      setTotalAmount(total);
    }
  };

  // Tạo mã đơn tự động
  const createOrderId = () => {
    const maxId = orders.length > 0 ? Math.max(...orders.map(o => parseInt(o.id.slice(2)))) : 0;
    return `DH${String(maxId + 1).padStart(3, '0')}`;
  };

  const resetSampleData = () => {
    setCustomers(initialCustomers);
    setProducts(initialProducts);
    setOrders(initialOrders);
    localStorage.removeItem('orders');
    localStorage.removeItem('customers');
    localStorage.removeItem('products');
    message.success('Đã tải lại dữ liệu mẫu. Nếu không thấy, hãy refresh trang.');
  };

  // Tính tổng tiền từ sản phẩm
  const calculateTotal = (orderProducts: { productId: number; quantity: number }[]) => {
    return orderProducts.reduce((total, item) => {
      const product = products.find(p => p.id === item.productId);
      return total + (product ? product.price * item.quantity : 0);
    }, 0);
  };

  // Lọc và sắp xếp dữ liệu
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = orders.filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchText.toLowerCase()) ||
                           order.customerName.toLowerCase().includes(searchText.toLowerCase());
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    filtered.sort((a, b) => {
      const aValue = sortField === 'createdAt' ? new Date(a.createdAt).getTime() : a.totalAmount;
      const bValue = sortField === 'createdAt' ? new Date(b.createdAt).getTime() : b.totalAmount;
      return sortOrder === 'ascend' ? aValue - bValue : bValue - aValue;
    });

    return filtered;
  }, [orders, searchText, statusFilter, sortField, sortOrder]);

  // Thêm/chỉnh sửa đơn hàng
  const handleSubmitOrder = () => {
    form.validateFields().then(values => {
      if (!values.products || values.products.length === 0) {
        message.error('Vui lòng thêm ít nhất một sản phẩm');
        return;
      }
      const customer = customers.find(c => c.id === values.customerId)!;
      const orderProducts = values.products.map((item: any) => ({
        productId: item.productId,
        productName: products.find(p => p.id === item.productId)!.name,
        quantity: item.quantity,
        price: products.find(p => p.id === item.productId)!.price,
      }));
      const totalAmount = calculateTotal(orderProducts);

      const orderData: Order = {
        id: editingOrder ? editingOrder.id : createOrderId(),
        customerName: customer.name,
        phone: customer.phone,
        address: customer.address,
        products: orderProducts,
        totalAmount,
        status: values.status || 'Chờ xác nhận',
        createdAt: editingOrder ? editingOrder.createdAt : new Date().toISOString().split('T')[0],
      };

      try {
        if (editingOrder) {
          updateOrder(orderData);
          message.success('Cập nhật đơn hàng thành công');
        } else {
          addOrder(orderData);
          message.success('Thêm đơn hàng thành công');
        }
        setModalOpen(false);
        setEditingOrder(null);
        form.resetFields();
      } catch (error: any) {
        message.error(error.message);
      }
    });
  };

  // Hủy đơn hàng
  const handleCancelOrder = (order: Order) => {
    if (order.status !== 'Chờ xác nhận') {
      message.error('Chỉ có thể hủy đơn hàng ở trạng thái "Chờ xác nhận"');
      return;
    }
    updateOrderStatus(order.id, 'Hủy');
    message.success('Đã hủy đơn hàng');
  };

  // Mở modal thêm/chỉnh sửa
  const openModal = (order?: Order) => {
    setEditingOrder(order || null);
    if (order) {
      const customer = customers.find(c => c.name === order.customerName);
      form.setFieldsValue({
        customerId: customer?.id,
        status: order.status,
        products: order.products.map(p => ({ productId: p.productId, quantity: p.quantity })),
      });
      // Tính tổng tiền ban đầu cho đơn hàng đang chỉnh sửa
      setTotalAmount(order.totalAmount);
    } else {
      form.resetFields();
      form.setFieldsValue({ status: 'Chờ xác nhận' });
      setTotalAmount(0);
    }
    setModalOpen(true);
  };

  const statusColor = (status: OrderStatus) => {
    switch (status) {
      case 'Chờ xác nhận': return 'orange';
      case 'Đang giao': return 'blue';
      case 'Hoàn thành': return 'green';
      case 'Hủy': return 'red';
      default: return 'gray';
    }
  };

  const orderSummary = useMemo(() => ({
    total: orders.length,
    pending: orders.filter(o => o.status === 'Chờ xác nhận').length,
    delivering: orders.filter(o => o.status === 'Đang giao').length,
    completed: orders.filter(o => o.status === 'Hoàn thành').length,
    canceled: orders.filter(o => o.status === 'Hủy').length,
  }), [orders]);

  const columns = [
    { title: 'Mã đơn', dataIndex: 'id', key: 'id' },
    { title: 'Khách hàng', dataIndex: 'customerName', key: 'customerName' },
    { title: 'Ngày đặt', dataIndex: 'createdAt', key: 'createdAt' },
    { title: 'Tổng tiền', dataIndex: 'totalAmount', key: 'totalAmount', render: (v: number) => v.toLocaleString() + '₫' },
    {
      title: 'Trạng thái',
      key: 'status',
      render: (_: any, record: Order) => (
        <Select
          value={record.status}
          onChange={(v: OrderStatus) => updateOrderStatus(record.id, v)}
          style={{ width: 120 }}
          disabled={record.status === 'Hủy'}
        >
          {['Chờ xác nhận', 'Đang giao', 'Hoàn thành', 'Hủy'].map(s => <Option key={s} value={s}>{s}</Option>)}
        </Select>
      ),
    },
    {
      title: 'Hành động',
      key: 'actions',
      render: (_: any, record: Order) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openModal(record)}>Sửa</Button>
          <Button size="small" onClick={() => setSelectedOrder(record)}>Chi tiết</Button>
          {record.status === 'Chờ xác nhận' && (
            <Popconfirm
              title="Bạn có chắc muốn hủy đơn hàng này?"
              onConfirm={() => handleCancelOrder(record)}
              okText="Có"
              cancelText="Không"
            >
              <Button size="small" danger icon={<DeleteOutlined />}>Hủy</Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#f5f7fb', minHeight: '100vh' }}>
      <Card bordered={false} style={{ marginBottom: 20, borderRadius: 16, boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)' }}>
        <Row justify="space-between" align="middle">
          <Col>
            <div style={{ marginBottom: 8 }}>
              <h2 style={{ margin: 0 }}>Quản lý đơn hàng</h2>
              <p style={{ margin: '8px 0 0', color: '#6b7280' }}>Tìm kiếm, lọc và quản lý tất cả đơn hàng của khách hàng.</p>
            </div>
          </Col>
          <Col>
            <Space>
              <Button icon={<ReloadOutlined />} onClick={resetSampleData}>Tải lại mẫu</Button>
              <Button type="primary" icon={<PlusOutlined />} onClick={() => openModal()}>
                Thêm đơn hàng
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={[16, 16]} style={{ marginBottom: 20 }}>
        <Col xs={24} sm={12} md={6}>
          <Card type="inner" bordered={false} style={{ borderRadius: 14, minHeight: 100 }}>
            <p style={{ margin: 0, color: '#6b7280' }}>Tổng đơn hàng</p>
            <h3 style={{ marginTop: 10 }}>{orderSummary.total}</h3>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card type="inner" bordered={false} style={{ borderRadius: 14, minHeight: 100 }}>
            <p style={{ margin: 0, color: '#6b7280' }}>Chờ xác nhận</p>
            <h3 style={{ marginTop: 10 }}>{orderSummary.pending}</h3>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card type="inner" bordered={false} style={{ borderRadius: 14, minHeight: 100 }}>
            <p style={{ margin: 0, color: '#6b7280' }}>Đang giao</p>
            <h3 style={{ marginTop: 10 }}>{orderSummary.delivering}</h3>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card type="inner" bordered={false} style={{ borderRadius: 14, minHeight: 100 }}>
            <p style={{ margin: 0, color: '#6b7280' }}>Hoàn thành</p>
            <h3 style={{ marginTop: 10 }}>{orderSummary.completed}</h3>
          </Card>
        </Col>
      </Row>

      <Card style={{ borderRadius: 16, marginBottom: 20 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={10}>
            <Input
              placeholder="Tìm kiếm theo mã đơn hoặc khách hàng"
              prefix={<SearchOutlined />}
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Select value={statusFilter} onChange={setStatusFilter} style={{ width: '100%' }}>
              <Option value="all">Tất cả trạng thái</Option>
              <Option value="Chờ xác nhận">Chờ xác nhận</Option>
              <Option value="Đang giao">Đang giao</Option>
              <Option value="Hoàn thành">Hoàn thành</Option>
              <Option value="Hủy">Hủy</Option>
            </Select>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Select value={`${sortField}-${sortOrder}`} onChange={(value) => {
              const [field, order] = value.split('-');
              setSortField(field as 'createdAt' | 'totalAmount');
              setSortOrder(order as 'ascend' | 'descend');
            }} style={{ width: '100%' }}>
              <Option value="createdAt-descend">Ngày đặt (mới nhất)</Option>
              <Option value="createdAt-ascend">Ngày đặt (cũ nhất)</Option>
              <Option value="totalAmount-descend">Tổng tiền (cao nhất)</Option>
              <Option value="totalAmount-ascend">Tổng tiền (thấp nhất)</Option>
            </Select>
          </Col>
          <Col xs={24} md={2}>
            <Button type="default" block icon={<ReloadOutlined />} onClick={resetSampleData}>Reset</Button>
          </Col>
        </Row>
      </Card>

      <Card style={{ borderRadius: 16 }}>
        <Table
          columns={columns}
          dataSource={filteredAndSortedOrders}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          bordered
          style={{ background: '#ffffff' }}
        />
      </Card>

      {/* Modal thêm/chỉnh sửa đơn hàng */}
      <Modal
        visible={modalOpen}
        title={editingOrder ? "Chỉnh sửa đơn hàng" : "Thêm đơn hàng"}
        onCancel={() => { setModalOpen(false); setEditingOrder(null); form.resetFields(); setTotalAmount(0); }}
        onOk={handleSubmitOrder}
        width={800}
      >
        <Form form={form} layout="vertical" onValuesChange={handleFormValuesChange}>
          <Form.Item name="customerId" label="Khách hàng" rules={[{ required: true, message: 'Vui lòng chọn khách hàng' }]}>
            <Select placeholder="Chọn khách hàng">
              {customers.map(c => (
                <Option key={c.id} value={c.id}>{c.name} - {c.phone}</Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}>
            <Select placeholder="Chọn trạng thái">
              <Option value="Chờ xác nhận">Chờ xác nhận</Option>
              <Option value="Đang giao">Đang giao</Option>
              <Option value="Hoàn thành">Hoàn thành</Option>
              <Option value="Hủy">Hủy</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Sản phẩm" required>
            <Form.List name="products">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space key={key} style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                      <Form.Item
                        {...restField}
                        name={[name, 'productId']}
                        rules={[{ required: true, message: 'Chọn sản phẩm' }]}
                      >
                        <Select placeholder="Chọn sản phẩm" style={{ width: 200 }}>
                          {products.map(p => (
                            <Option key={p.id} value={p.id}>{p.name} ({p.quantity} còn)</Option>
                          ))}
                        </Select>
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, 'quantity']}
                        rules={[
                          { required: true, message: 'Nhập số lượng' },
                          ({ getFieldValue }) => ({
                            validator(_, value) {
                              const productId = getFieldValue(['products', name, 'productId']);
                              if (productId && value) {
                                const product = products.find(p => p.id === productId);
                                if (product && value > product.quantity) {
                                  return Promise.reject(new Error(`Số lượng không được vượt quá ${product.quantity}`));
                                }
                              }
                              return Promise.resolve();
                            },
                          }),
                        ]}
                      >
                        <InputNumber min={1} placeholder="Số lượng" />
                      </Form.Item>
                      <Button type="link" onClick={() => remove(name)}>Xóa</Button>
                    </Space>
                  ))}
                  <Form.Item>
                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                      Thêm sản phẩm
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
          </Form.Item>
          <Form.Item label="Tổng tiền">
            <span style={{ fontSize: 16, fontWeight: 'bold', color: '#1890ff' }}>
              {totalAmount.toLocaleString()}₫
            </span>
          </Form.Item>
        </Form>
      </Modal>

      {/* Modal xem chi tiết */}
      <Modal
        visible={!!selectedOrder}
        title={`Chi tiết đơn hàng ${selectedOrder?.id}`}
        footer={null}
        onCancel={() => setSelectedOrder(null)}
        width={650}
      >
        {selectedOrder && (
          <div>
            <Descriptions column={1} bordered size="small" style={{ marginBottom: 16 }}>
              <Descriptions.Item label="Khách hàng">{selectedOrder.customerName}</Descriptions.Item>
              <Descriptions.Item label="Điện thoại">{selectedOrder.phone}</Descriptions.Item>
              <Descriptions.Item label="Địa chỉ">{selectedOrder.address}</Descriptions.Item>
              <Descriptions.Item label="Ngày tạo">{selectedOrder.createdAt}</Descriptions.Item>
              <Descriptions.Item label="Trạng thái">
                <Tag color={statusColor(selectedOrder.status)}>{selectedOrder.status}</Tag>
              </Descriptions.Item>
            </Descriptions>

            <div style={{ marginBottom: 16 }}>
              <h4 style={{ marginBottom: 12 }}>Sản phẩm</h4>
              <div style={{ background: '#fafafa', padding: 16, borderRadius: 12 }}>
                {selectedOrder.products.map((p, index) => (
                  <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.productName}</div>
                      <div style={{ color: '#6b7280' }}>x{p.quantity} • {p.price.toLocaleString()}₫</div>
                    </div>
                    <div style={{ fontWeight: 600 }}>{(p.price * p.quantity).toLocaleString()}₫</div>
                  </div>
                ))}
              </div>
            </div>

            <Divider />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#6b7280' }}>Tổng tiền</span>
              <span style={{ fontSize: 18, fontWeight: 700 }}>{selectedOrder.totalAmount.toLocaleString()}₫</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrdersPage;