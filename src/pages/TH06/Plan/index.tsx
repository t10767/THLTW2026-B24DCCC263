import React, { useEffect, useMemo, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Input,
  Select,
  DatePicker,
  Table,
  Space,
  Modal,
  Form,
  InputNumber,
  Result,
  Tag,
  Statistic,
  Popconfirm,
  message,
  Grid,
  Drawer,
  Timeline,
  Divider,
  Typography,
  Empty,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  PrinterOutlined,
  SaveOutlined,
} from '@ant-design/icons';
import type { Destination, TravelPlan, ItineraryItem } from '@/models/travelplan';
import { defaultDestinations } from '@/models/travelplan';
import { getData, setData } from '@/utils/storage';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const { Title, Text, Paragraph } = Typography;
const { useBreakpoint } = Grid;

export default function TravelPlanPage() {
  const screens = useBreakpoint();
  const searchParams = new URLSearchParams(window.location.search);
  const destinationIdFromUrl = searchParams.get('destinationId');

  const [destinations, setDestinations] = useState<Destination[]>(() => {
    const stored = getData<Destination[]>('destinations');
    return stored && stored.length > 0 ? stored : defaultDestinations;
  });

  const [plans, setPlans] = useState<TravelPlan[]>(() => {
    return getData<TravelPlan[]>('travel_plans') || [];
  });

  const [currentPlan, setCurrentPlan] = useState<TravelPlan | null>(() => {
    const stored = getData<TravelPlan>('current_plan');
    if (stored) return stored;
    if (destinationIdFromUrl) {
      return {
        id: `plan-${Date.now()}`,
        title: 'Kế hoạch mới',
        startDate: dayjs().format('YYYY-MM-DD'),
        endDate: dayjs().add(3, 'days').format('YYYY-MM-DD'),
        budget: 5000000,
        items: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
    }
    return null;
  });

  const [showPlanForm, setShowPlanForm] = useState(false);
  const [showAddItem, setShowAddItem] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<string | null>(
    destinationIdFromUrl,
  );
  const [form] = Form.useForm();
  const [itemForm] = Form.useForm();
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<TravelPlan | null>(null);

  // Save current plan
  useEffect(() => {
    if (currentPlan) {
      setData('current_plan', currentPlan);
    }
  }, [currentPlan]);

  // Save all plans
  useEffect(() => {
    setData('travel_plans', plans);
  }, [plans]);

  const getDestinationName = (id: string) => {
    return destinations.find((d) => d.id === id)?.name || 'Unknown';
  };

  const calculateTravelTime = (from: Destination, to: Destination): number => {
    // Simple calculation: based on distance
    const distances: Record<string, Record<string, number>> = {
      '1': { '2': 8, '3': 24, '4': 36, '5': 48, '6': 20, '7': 12, '8': 32 },
      '2': { '1': 8, '3': 20, '4': 18, '5': 30, '6': 10, '7': 6, '8': 25 },
      '3': { '1': 24, '2': 20, '4': 12, '5': 20, '6': 16, '7': 18, '8': 4 },
      '4': { '1': 36, '2': 18, '3': 12, '5': 8, '6': 4, '7': 10, '8': 16 },
      '5': { '1': 48, '2': 30, '3': 20, '4': 8, '6': 12, '7': 20, '8': 24 },
      '6': { '1': 20, '2': 10, '3': 16, '4': 4, '5': 12, '7': 6, '8': 14 },
      '7': { '1': 12, '2': 6, '3': 18, '4': 10, '5': 20, '6': 6, '8': 20 },
      '8': { '1': 32, '2': 25, '3': 4, '4': 16, '5': 24, '6': 14, '7': 20 },
    };

    return distances[from.id]?.[to.id] || 8;
  };

  const handleCreatePlan = (values: any) => {
    const newPlan: TravelPlan = {
      id: `plan-${Date.now()}`,
      title: values.title,
      startDate: values.dateRange[0].format('YYYY-MM-DD'),
      endDate: values.dateRange[1].format('YYYY-MM-DD'),
      budget: values.budget,
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setCurrentPlan(newPlan);
    setShowPlanForm(false);
    form.resetFields();
    message.success('Tạo kế hoạch thành công!');
  };

  const handleAddItem = (values: any) => {
    if (!currentPlan) return;

    const destinationId = values.destinationId;
    const duration = values.duration || 1;

    const newItem: ItineraryItem = {
      id: `item-${Date.now()}`,
      destinationId,
      dayNumber: Math.max(...currentPlan.items.map((i) => i.dayNumber), 0) + 1,
      duration,
      notes: values.notes || '',
      activities: values.activities?.split(',').filter(Boolean).map((s: string) => s.trim()) || [],
    };

    const updatedPlan = {
      ...currentPlan,
      items: [...currentPlan.items, newItem],
      updatedAt: new Date().toISOString(),
    };

    setCurrentPlan(updatedPlan);
    setShowAddItem(false);
    itemForm.resetFields();
    message.success('Thêm điểm đến vào lịch trình thành công!');
  };

  const handleRemoveItem = (itemId: string) => {
    if (!currentPlan) return;
    const updatedPlan = {
      ...currentPlan,
      items: currentPlan.items.filter((i) => i.id !== itemId),
      updatedAt: new Date().toISOString(),
    };
    setCurrentPlan(updatedPlan);
    message.success('Xóa điểm đến khỏi lịch trình thành công!');
  };

  const handleSavePlan = () => {
    if (!currentPlan) return;
    const updated = [...plans.filter((p) => p.id !== currentPlan.id), currentPlan];
    setPlans(updated);
    message.success('Lưu kế hoạch thành công!');
  };

  const calculateBudget = useMemo(() => {
    if (!currentPlan || !currentPlan.items.length) return 0;

    let total = 0;
    currentPlan.items.forEach((item) => {
      const dest = destinations.find((d) => d.id === item.destinationId);
      if (dest) {
        const costPerDay =
          dest.costs.food +
          dest.costs.accommodation +
          Math.floor(dest.costs.transport / currentPlan.items.length);
        total += costPerDay * item.duration;
      }
    });
    return total;
  }, [currentPlan, destinations]);

  const daysCount = currentPlan
    ? dayjs(currentPlan.endDate).diff(dayjs(currentPlan.startDate), 'days') + 1
    : 0;

  const budgetRemaining = currentPlan ? currentPlan.budget - calculateBudget : 0;
  const budgetExceeded = budgetRemaining < 0;

  if (!currentPlan) {
    return (
      <div style={{ padding: screens.xs ? '12px' : '24px', background: '#f5f5f5', minHeight: '100vh' }}>
        <Result
          status="info"
          title="Chưa có kế hoạch du lịch"
          subTitle="Hãy tạo một kế hoạch mới để bắt đầu lên lịch trình du lịch"
          extra={
            <Button
              type="primary"
              size="large"
              icon={<PlusOutlined />}
              onClick={() => setShowPlanForm(true)}
            >
              Tạo kế hoạch mới
            </Button>
          }
        />

        {/* Create Plan Modal */}
        <Modal
          title="Tạo kế hoạch du lịch mới"
          open={showPlanForm}
          onCancel={() => setShowPlanForm(false)}
          footer={null}
          width={screens.xs ? '100%' : 600}
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleCreatePlan}
          >
            <Form.Item
              name="title"
              label="Tên kế hoạch"
              rules={[{ required: true, message: 'Vui lòng nhập tên kế hoạch' }]}
            >
              <Input placeholder="Ví dụ: Du lịch Đà Nẵng 2024" />
            </Form.Item>

            <Form.Item
              name="dateRange"
              label="Thời gian du lịch"
              rules={[{ required: true, message: 'Vui lòng chọn thời gian' }]}
            >
              <DatePicker.RangePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
            </Form.Item>

            <Form.Item
              name="budget"
              label="Ngân sách (VNĐ)"
              rules={[{ required: true, message: 'Vui lòng nhập ngân sách' }]}
              initialValue={5000000}
            >
              <InputNumber
                style={{ width: '100%' }}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => parseInt(value?.replace(/,/g, '') || '0', 10)}
              />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" block size="large">
                Tạo kế hoạch
              </Button>
            </Form.Item>
          </Form>
        </Modal>
      </div>
    );
  }

  return (
    <div style={{ padding: screens.xs ? '12px' : '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header Info */}
      <Row gutter={[12, 12]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Kế hoạch"
              value={currentPlan.title}
              valueStyle={{ fontSize: '18px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Số ngày"
              value={daysCount}
              suffix="ngày"
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Chi phí ước tính"
              value={calculateBudget}
              suffix="đ"
              valueStyle={{ color: budgetExceeded ? '#cf1322' : '#3f8600', fontSize: '16px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={budgetExceeded ? 'Vượt ngân sách' : 'Còn lại'}
              value={Math.abs(budgetRemaining)}
              suffix="đ"
              valueStyle={{ color: budgetExceeded ? '#cf1322' : '#3f8600' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Budget Alert */}
      {budgetExceeded && (
        <Card style={{ marginBottom: '24px', background: '#fff2f0', borderColor: '#ffccc7' }}>
          <Text strong style={{ color: '#cf1322' }}>
            ⚠️ Cảnh báo: Chi phí dự kiến vượt quá ngân sách {Math.abs(budgetRemaining).toLocaleString()}đ
          </Text>
        </Card>
      )}

      {/* Details and Items */}
      <Row gutter={[12, 16]}>
        {/* Itinerary */}
        <Col xs={24} md={16}>
          <Card
            title={
              <Space>
                <span>📅 Lịch trình chi tiết</span>
                <Tag>Từ {dayjs(currentPlan.startDate).format('DD/MM/YYYY')} - {dayjs(currentPlan.endDate).format('DD/MM/YYYY')}</Tag>
              </Space>
            }
            extra={
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={() => setShowAddItem(true)}
              >
                Thêm điểm đến
              </Button>
            }
          >
            {currentPlan.items.length === 0 ? (
              <Empty
                description="Chưa có điểm đến"
                style={{ marginTop: '24px', marginBottom: '24px' }}
              />
            ) : (
              <Timeline
                items={currentPlan.items.map((item) => {
                  const dest = destinations.find((d) => d.id === item.destinationId);
                  const dayNum = currentPlan.items.findIndex((i) => i.id === item.id) + 1;
                  return {
                    children: (
                      <Card
                        size="small"
                        style={{ marginBottom: '12px' }}
                        extra={
                          <Popconfirm
                            title="Xóa điểm đến?"
                            description="Bạn có chắc chắn muốn xóa điểm đến này khỏi lịch trình không?"
                            onConfirm={() => handleRemoveItem(item.id)}
                            okText="Xóa"
                            cancelText="Hủy"
                          >
                            <Button type="text" danger icon={<DeleteOutlined />} />
                          </Popconfirm>
                        }
                      >
                        <Row gutter={[12, 12]}>
                          <Col xs={24} sm={8}>
                            <div>
                              <Text strong>📍 {dest?.name}</Text>
                              <div style={{ marginTop: '4px', fontSize: '12px' }}>
                                <Text type="secondary">{dest?.location}</Text>
                              </div>
                            </div>
                          </Col>
                          <Col xs={24} sm={8}>
                            <div>
                              <Text strong>⏱️ Thời lượng: {item.duration} ngày</Text>
                            </div>
                          </Col>
                          <Col xs={24} sm={8}>
                            <div>
                              <Text strong>💰 Chi phí: {(dest ? dest.costs.food + dest.costs.accommodation : 0).toLocaleString()}đ</Text>
                            </div>
                          </Col>
                        </Row>
                        {item.notes && (
                          <>
                            <Divider style={{ margin: '8px 0' }} />
                            <Text type="secondary" style={{ fontSize: '12px' }}>
                              📝 {item.notes}
                            </Text>
                          </>
                        )}
                        {item.activities.length > 0 && (
                          <>
                            <Divider style={{ margin: '8px 0' }} />
                            <div>
                              {item.activities.map((act) => (
                                <Tag key={act} size="small" color="blue">
                                  {act}
                                </Tag>
                              ))}
                            </div>
                          </>
                        )}
                      </Card>
                    ),
                  };
                })}
              />
            )}
          </Card>
        </Col>

        {/* Sidebar */}
        <Col xs={24} md={8}>
          <Space direction="vertical" style={{ width: '100%' }} size="large">
            {/* Actions */}
            <Card>
              <Space direction="vertical" style={{ width: '100%' }}>
                <Button
                  type="primary"
                  block
                  size="large"
                  icon={<SaveOutlined />}
                  onClick={handleSavePlan}
                >
                  Lưu kế hoạch
                </Button>
                <Button
                  block
                  size="large"
                  icon={<PrinterOutlined />}
                  onClick={() => window.print()}
                >
                  In/PDF
                </Button>
                <Button
                  danger
                  block
                  onClick={() => {
                    setCurrentPlan(null);
                    setData('current_plan', null);
                    message.success('Xóa kế hoạch thành công!');
                  }}
                >
                  Xóa kế hoạch
                </Button>
              </Space>
            </Card>

            {/* Quick Stats */}
            <Card title="📊 Thống kê nhanh" size="small">
              <Space direction="vertical" style={{ width: '100%', fontSize: '14px' }}>
                <div>
                  <Text>Số điểm đến:</Text>
                  <b style={{ float: 'right' }}>{currentPlan.items.length}</b>
                </div>
                <Divider style={{ margin: '8px 0' }} />
                <div>
                  <Text>Ngân sách:</Text>
                  <b style={{ float: 'right' }}>
                    {currentPlan.budget.toLocaleString()}đ
                  </b>
                </div>
                <div>
                  <Text>Chi phí dự kiến:</Text>
                  <b style={{ color: budgetExceeded ? '#cf1322' : '#3f8600', float: 'right' }}>
                    {calculateBudget.toLocaleString()}đ
                  </b>
                </div>
                <div>
                  <Text>Còn lại:</Text>
                  <b style={{ color: budgetRemaining >= 0 ? '#3f8600' : '#cf1322', float: 'right' }}>
                    {budgetRemaining.toLocaleString()}đ
                  </b>
                </div>
              </Space>
            </Card>

            {/* Saved Plans */}
            {plans.length > 0 && (
              <Card title="💾 Các kế hoạch đã lưu" size="small">
                <Space direction="vertical" style={{ width: '100%' }}>
                  {plans.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setCurrentPlan(p);
                        message.success('Đã tải kế hoạch: ' + p.title);
                      }}
                      style={{
                        padding: '8px',
                        background: currentPlan?.id === p.id ? '#e6f7ff' : '#fafafa',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        border: currentPlan?.id === p.id ? '2px solid #1890ff' : 'none',
                      }}
                    >
                      <Text strong>{p.title}</Text>
                      <div style={{ fontSize: '12px', color: '#666' }}>
                        {p.items.length} điểm đến - {dayjs(p.startDate).format('DD/MM/YYYY')}
                      </div>
                    </div>
                  ))}
                </Space>
              </Card>
            )}
          </Space>
        </Col>
      </Row>

      {/* Add Item Modal */}
      <Modal
        title="Thêm điểm đến vào lịch trình"
        open={showAddItem}
        onCancel={() => setShowAddItem(false)}
        footer={null}
        width={screens.xs ? '100%' : 600}
      >
        <Form form={itemForm} layout="vertical" onFinish={handleAddItem}>
          <Form.Item
            name="destinationId"
            label="Chọn điểm đến"
            rules={[{ required: true, message: 'Vui lòng chọn điểm đến' }]}
          >
            <Select
              placeholder="Chọn điểm đến..."
              options={destinations.map((d) => ({
                label: `${d.name} - ${d.location}`,
                value: d.id,
              }))}
            />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Số ngày ở đó"
            rules={[{ required: true, message: 'Vui lòng nhập số ngày' }]}
            initialValue={1}
          >
            <InputNumber min={1} max={30} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="activities"
            label="Các hoạt động (cách nhau bởi dấu phẩy)"
          >
            <Input placeholder="Ví dụ: Bơi lội, Tham quan chùa, Ăn hải sản" />
          </Form.Item>

          <Form.Item
            name="notes"
            label="Ghi chú"
          >
            <Input.TextArea placeholder="Ghi chú thêm..." rows={3} />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              Thêm vào lịch trình
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
