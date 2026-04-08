import React, { useMemo, useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Input,
  InputNumber,
  Form,
  Modal,
  Space,
  Table,
  Statistic,
  Upload,
  Select,
  Tag,
  Popconfirm,
  message,
  Tabs,
  Empty,
  Grid,
  Typography,
  Image,
  Rate,
  Checkbox,
  List,
} from 'antd';
import {
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  PictureOutlined,
  BarChartOutlined,
} from '@ant-design/icons';
import type { Destination, DestinationType } from '@/models/travelplan';
import { defaultDestinations } from '@/models/travelplan';
import { getData, setData } from '@/utils/storage';
import ColumnChart from '@/components/Chart/ColumnChart';

const { Title, Text, Paragraph } = Typography;
const { useBreakpoint } = Grid;
const { TextArea } = Input;

interface DestinationFormData extends Destination {
  bestMonthsArray?: string[];
  attractionsArray?: string;
}

export default function AdminManagement() {
  const screens = useBreakpoint();
  const [destinations, setDestinations] = useState<Destination[]>(() => {
    const stored = getData<Destination[]>('destinations');
    return stored && stored.length > 0 ? stored : defaultDestinations;
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();
  const [activeTab, setActiveTab] = useState('destinations');

  // Save to storage
  React.useEffect(() => {
    setData('destinations', destinations);
  }, [destinations]);

  const handleAddDestination = (values: any) => {
    if (editingId) {
      // Update existing
      setDestinations(
        destinations.map((dest) =>
          dest.id === editingId
            ? {
                ...dest,
                name: values.name,
                type: values.type,
                description: values.description,
                image: values.image || dest.image,
                rating: values.rating,
                reviewCount: values.reviewCount,
                location: values.location,
                viewingTime: values.viewingTime,
                costs: {
                  food: values.costFood,
                  accommodation: values.costAccommodation,
                  transport: values.costTransport,
                },
                bestMonths: values.bestMonths || [],
                attractions: (values.attractions || '').split(',').map((s: string) => s.trim()).filter(Boolean),
              }
            : dest,
        ),
      );
      message.success('Cập nhật điểm đến thành công!');
    } else {
      // Add new
      const newDestination: Destination = {
        id: `dest-${Date.now()}`,
        name: values.name,
        type: values.type,
        description: values.description,
        image: values.image,
        rating: values.rating,
        reviewCount: values.reviewCount || 0,
        location: values.location,
        viewingTime: values.viewingTime,
        costs: {
          food: values.costFood,
          accommodation: values.costAccommodation,
          transport: values.costTransport,
        },
        bestMonths: values.bestMonths || [],
        attractions: (values.attractions || '').split(',').map((s: string) => s.trim()).filter(Boolean),
      };
      setDestinations([...destinations, newDestination]);
      message.success('Thêm điểm đến thành công!');
    }
    setShowForm(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleEditDestination = (destination: Destination) => {
    setEditingId(destination.id);
    form.setFieldsValue({
      name: destination.name,
      type: destination.type,
      description: destination.description,
      image: destination.image,
      rating: destination.rating,
      reviewCount: destination.reviewCount,
      location: destination.location,
      viewingTime: destination.viewingTime,
      costFood: destination.costs.food,
      costAccommodation: destination.costs.accommodation,
      costTransport: destination.costs.transport,
      bestMonths: destination.bestMonths,
      attractions: destination.attractions.join(', '),
    });
    setShowForm(true);
  };

  const handleDeleteDestination = (id: string) => {
    setDestinations(destinations.filter((d) => d.id !== id));
    message.success('Xóa điểm đến thành công!');
  };

  const getTypeColor = (type: DestinationType): string => {
    const colors: Record<DestinationType, string> = {
      beach: 'blue',
      mountain: 'green',
      city: 'orange',
      rural: 'cyan',
      historical: 'purple',
    };
    return colors[type];
  };

  const getTypeLabel = (type: DestinationType): string => {
    const labels: Record<DestinationType, string> = {
      beach: 'Biển',
      mountain: 'Núi',
      city: 'Thành phố',
      rural: 'Nông thôn',
      historical: 'Lịch sử',
    };
    return labels[type];
  };

  const columns = [
    {
      title: 'Tên',
      dataIndex: 'name',
      key: 'name',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Loại hình',
      dataIndex: 'type',
      key: 'type',
      render: (type: DestinationType) => (
        <Tag color={getTypeColor(type)}>{getTypeLabel(type)}</Tag>
      ),
    },
    {
      title: 'Vị trí',
      dataIndex: 'location',
      key: 'location',
    },
    {
      title: 'Đánh giá',
      dataIndex: 'rating',
      key: 'rating',
      render: (rating: number) => (
        <div>
          <Rate disabled value={rating} style={{ fontSize: '14px' }} />
          <span style={{ marginLeft: '8px' }}>({rating})</span>
        </div>
      ),
    },
    {
      title: 'Chi phí (đ)',
      key: 'costs',
      render: (_: any, record: Destination) => {
        const total = record.costs.food + record.costs.accommodation + record.costs.transport;
        return <span>{total.toLocaleString()}</span>;
      },
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Destination) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEditDestination(record)}
          />
          <Popconfirm
            title="Xóa điểm đến?"
            description="Bạn có chắc chắn muốn xóa điểm đến này?"
            onConfirm={() => handleDeleteDestination(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button danger type="text" icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  // Statistics
  const stats = useMemo(() => {
    const typeCount = destinations.reduce(
      (acc, d) => {
        acc[d.type] = (acc[d.type] || 0) + 1;
        return acc;
      },
      {} as Record<DestinationType, number>,
    );

    const avgRating = destinations.length > 0
      ? (destinations.reduce((sum, d) => sum + d.rating, 0) / destinations.length).toFixed(2)
      : 0;

    const chartData = Object.entries(typeCount).map(([type, count]) => ({
      type: getTypeLabel(type as DestinationType),
      count,
    }));

    return { typeCount, avgRating, chartData };
  }, [destinations]);

  const monthNames: Record<string, string> = {
    '01': 'Tháng 1',
    '02': 'Tháng 2',
    '03': 'Tháng 3',
    '04': 'Tháng 4',
    '05': 'Tháng 5',
    '06': 'Tháng 6',
    '07': 'Tháng 7',
    '08': 'Tháng 8',
    '09': 'Tháng 9',
    '10': 'Tháng 10',
    '11': 'Tháng 11',
    '12': 'Tháng 12',
  };

  return (
    <div style={{ padding: screens.xs ? '12px' : '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <Title level={2} style={{ marginBottom: '24px' }}>
        ⚙️ Quản trị ứng dụng
      </Title>

      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          {
            key: 'destinations',
            label: (
              <span>
                📍 Quản lý điểm đến ({destinations.length})
              </span>
            ),
            children: (
              <>
                {/* Quick Stats */}
                <Row gutter={[12, 12]} style={{ marginBottom: '24px' }}>
                  <Col xs={24} sm={12} md={6}>
                    <Card>
                      <Statistic
                        title="Tổng điểm đến"
                        value={destinations.length}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <Card>
                      <Statistic
                        title="Đánh giá trung bình"
                        value={stats.avgRating}
                        suffix="⭐"
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <Card>
                      <Statistic
                        title="Tổng review"
                        value={destinations.reduce((sum, d) => sum + d.reviewCount, 0)}
                      />
                    </Card>
                  </Col>
                  <Col xs={24} sm={12} md={6}>
                    <Card>
                      <Button
                        type="primary"
                        block
                        size="large"
                        icon={<PlusOutlined />}
                        onClick={() => {
                          setEditingId(null);
                          form.resetFields();
                          setShowForm(true);
                        }}
                      >
                        Thêm mới
                      </Button>
                    </Card>
                  </Col>
                </Row>

                {/* Destinations Table */}
                <Card
                  title="📋 Danh sách điểm đến"
                  style={{ marginBottom: '24px' }}
                >
                  {destinations.length === 0 ? (
                    <Empty description="Chưa có điểm đến nào" />
                  ) : (
                    <Table
                      columns={columns}
                      dataSource={destinations}
                      rowKey="id"
                      pagination={{ pageSize: 10 }}
                      scroll={{ x: true }}
                    />
                  )}
                </Card>
              </>
            ),
          },
          {
            key: 'statistics',
            label: <span>📊 Thống kê</span>,
            children: (
              <>
                {/* Type Distribution */}
                <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
                  <Col xs={24} md={12}>
                    <Card title="📈 Phân bổ theo loại hình">
                      {stats.chartData.length === 0 ? (
                        <Empty description="Chưa có dữ liệu" />
                      ) : (
                        <ColumnChart
                          data={stats.chartData}
                          xField="type"
                          yField="count"
                        />
                      )}
                    </Card>
                  </Col>
                  <Col xs={24} md={12}>
                    <Card title="📊 Chi tiết theo loại hình">
                      <List
                        dataSource={Object.entries(stats.typeCount).map(([type, count]) => ({
                          type,
                          count,
                        }))}
                        renderItem={(item) => (
                          <List.Item>
                            <List.Item.Meta
                              title={getTypeLabel(item.type as DestinationType)}
                              description={`${item.count} điểm đến`}
                            />
                            <div>{item.count}</div>
                          </List.Item>
                        )}
                      />
                    </Card>
                  </Col>
                </Row>

                {/* Top Destinations */}
                <Card title="⭐ Điểm đến được đánh giá cao nhất">
                  <List
                    dataSource={destinations.sort((a, b) => b.rating - a.rating).slice(0, 5)}
                    renderItem={(item) => (
                      <List.Item>
                        <List.Item.Meta
                          avatar={<Image src={item.image} width={50} height={50} />}
                          title={<strong>{item.name}</strong>}
                          description={
                            <div>
                              <div>{item.location}</div>
                              <Rate disabled value={item.rating} style={{ fontSize: '12px' }} />
                              <Text type="secondary" style={{ marginLeft: '8px' }}>
                                ({item.reviewCount} đánh giá)
                              </Text>
                            </div>
                          }
                        />
                      </List.Item>
                    )}
                  />
                </Card>
              </>
            ),
          },
        ]}
      />

      {/* Add/Edit Modal */}
      <Modal
        title={editingId ? 'Chỉnh sửa điểm đến' : 'Thêm điểm đến mới'}
        open={showForm}
        onCancel={() => {
          setShowForm(false);
          setEditingId(null);
          form.resetFields();
        }}
        width={screens.xs ? '100%' : 700}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddDestination}
        >
          <Row gutter={[12, 12]}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="name"
                label="Tên điểm đến"
                rules={[{ required: true, message: 'Vui lòng nhập tên!' }]}
              >
                <Input placeholder="Ví dụ: Phú Quốc" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="type"
                label="Loại hình"
                rules={[{ required: true, message: 'Vui lòng chọn loại hình!' }]}
              >
                <Select
                  placeholder="Chọn loại hình..."
                  options={[
                    { label: 'Biển', value: 'beach' },
                    { label: 'Núi', value: 'mountain' },
                    { label: 'Thành phố', value: 'city' },
                    { label: 'Nông thôn', value: 'rural' },
                    { label: 'Lịch sử', value: 'historical' },
                  ]}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="location"
            label="Vị trí địa lý"
            rules={[{ required: true, message: 'Vui lòng nhập vị trí!' }]}
          >
            <Input placeholder="Ví dụ: Kiên Giang, Việt Nam" />
          </Form.Item>

          <Form.Item
            name="description"
            label="Mô tả"
            rules={[{ required: true, message: 'Vui lòng nhập mô tả!' }]}
          >
            <TextArea rows={3} placeholder="Mô tả chi tiết về điểm đến..." />
          </Form.Item>

          <Form.Item
            name="image"
            label="URL hình ảnh"
            rules={[{ required: true, message: 'Vui lòng nhập URL hình ảnh!' }]}
          >
            <Input placeholder="https://..." />
          </Form.Item>

          <Row gutter={[12, 12]}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="rating"
                label="Đánh giá (0-5)"
                rules={[{ required: true, message: 'Vui lòng nhập đánh giá!' }]}
                initialValue={4.5}
              >
                <InputNumber min={0} max={5} step={0.1} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="reviewCount"
                label="Số lượng đánh giá"
                rules={[{ required: true, message: 'Vui lòng nhập số đánh giá!' }]}
                initialValue={0}
              >
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="viewingTime"
            label="Thời gian tham quan (giờ)"
            rules={[{ required: true }]}
            initialValue={24}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Row gutter={[12, 12]}>
            <Col xs={24} sm={8}>
              <Form.Item
                name="costFood"
                label="Chi phí ăn uống (đ)"
                rules={[{ required: true }]}
                initialValue={100000}
              >
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item
                name="costAccommodation"
                label="Chi phí lưu trú/đêm (đ)"
                rules={[{ required: true }]}
                initialValue={200000}
              >
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
            </Col>
            <Col xs={24} sm={8}>
              <Form.Item
                name="costTransport"
                label="Chi phí di chuyển (đ)"
                rules={[{ required: true }]}
                initialValue={100000}
              >
                <InputNumber style={{ width: '100%' }} min={0} />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="bestMonths"
            label="Tháng tốt nhất để đến"
          >
            <Checkbox.Group
              options={[
                { label: 'Tháng 1', value: '01' },
                { label: 'Tháng 2', value: '02' },
                { label: 'Tháng 3', value: '03' },
                { label: 'Tháng 4', value: '04' },
                { label: 'Tháng 5', value: '05' },
                { label: 'Tháng 6', value: '06' },
                { label: 'Tháng 7', value: '07' },
                { label: 'Tháng 8', value: '08' },
                { label: 'Tháng 9', value: '09' },
                { label: 'Tháng 10', value: '10' },
                { label: 'Tháng 11', value: '11' },
                { label: 'Tháng 12', value: '12' },
              ]}
            />
          </Form.Item>

          <Form.Item
            name="attractions"
            label="Điểm tham quan (cách nhau bởi dấu phẩy)"
          >
            <TextArea
              rows={2}
              placeholder="Ví dụ: Bãi sao, Rừng Cà Mau, Chợ nổi Cái Bè"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              {editingId ? 'Cập nhật' : 'Thêm mới'}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
