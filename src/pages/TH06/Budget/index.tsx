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
  Progress,
  Alert,
  Empty,
  Grid,
  Typography,
} from 'antd';
import { PlusOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { BudgetCategory } from '@/models/travelplan';
import { getData, setData } from '@/utils/storage';
import ColumnChart from '@/components/Chart/ColumnChart';
import DonutChart from '@/components/Chart/DonutChart';

const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

const defaultCategories: BudgetCategory[] = [
  {
    id: '1',
    name: 'Ăn uống',
    estimated: 2000000,
    actual: 0,
    color: '#FF6B6B',
  },
  {
    id: '2',
    name: 'Lưu trú',
    estimated: 2000000,
    actual: 0,
    color: '#4D96FF',
  },
  {
    id: '3',
    name: 'Di chuyển',
    estimated: 1000000,
    actual: 0,
    color: '#69C0FF',
  },
  {
    id: '4',
    name: 'Hoạt động & Vé cổng',
    estimated: 1500000,
    actual: 0,
    color: '#95DE64',
  },
  {
    id: '5',
    name: 'Khác',
    estimated: 500000,
    actual: 0,
    color: '#FFD666',
  },
];

export default function BudgetManagement() {
  const screens = useBreakpoint();
  const [categories, setCategories] = useState<BudgetCategory[]>(() => {
    const stored = getData('budget_categories') as BudgetCategory[];
    return stored && stored.length > 0 ? stored : defaultCategories;
  });

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  // Save to storage
  React.useEffect(() => {
    setData('budget_categories', categories);
  }, [categories]);

  const totalEstimated = useMemo(() => {
    return categories.reduce((sum, cat) => sum + cat.estimated, 0);
  }, [categories]);

  const totalActual = useMemo(() => {
    return categories.reduce((sum, cat) => sum + cat.actual, 0);
  }, [categories]);

  const totalRemaining = totalEstimated - totalActual;
  const spendingPercentage = Math.round((totalActual / totalEstimated) * 100);

  const handleAddCategory = (values: any) => {
    if (editingId) {
      // Update existing
      setCategories(
        categories.map((cat) =>
          cat.id === editingId
            ? {
                ...cat,
                name: values.name,
                estimated: values.estimated,
                actual: values.actual,
              }
            : cat,
        ),
      );
    } else {
      // Add new
      const newCategory: BudgetCategory = {
        id: `cat-${Date.now()}`,
        name: values.name,
        estimated: values.estimated,
        actual: values.actual,
        color: `hsl(${Math.random() * 360}, 70%, 60%)`,
      };
      setCategories([...categories, newCategory]);
    }
    setShowForm(false);
    setEditingId(null);
    form.resetFields();
  };

  const handleEdit = (category: BudgetCategory) => {
    setEditingId(category.id);
    form.setFieldsValue({
      name: category.name,
      estimated: category.estimated,
      actual: category.actual,
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    setCategories(categories.filter((cat) => cat.id !== id));
  };

  const budgetData = {
    xAxis: categories.map((cat) => cat.name),
    yAxis: [
      categories.map((cat) => cat.estimated),
      categories.map((cat) => cat.actual),
    ],
    yLabel: ['Dự tính', 'Thực tế'],
    colors: ['#1890ff', '#ff4d4f'],
  };

  const pieData = {
    xAxis: categories.map((cat) => cat.name),
    yAxis: [categories.map((cat) => cat.estimated)],
    yLabel: ['Phân bổ'],
    colors: categories.map((cat) => cat.color),
  };

  const isOverBudget = totalActual > totalEstimated;
  const overspend = isOverBudget ? totalActual - totalEstimated : 0;

  const columns = [
    {
      title: 'Hạng mục',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: BudgetCategory) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div
            style={{
              width: '12px',
              height: '12px',
              background: record.color,
              borderRadius: '2px',
            }}
          />
          <strong>{text}</strong>
        </div>
      ),
    },
    {
      title: 'Dự tính (đ)',
      dataIndex: 'estimated',
      key: 'estimated',
      render: (value: number) => value.toLocaleString(),
      width: screens.xs ? 100 : 150,
    },
    {
      title: 'Thực tế (đ)',
      dataIndex: 'actual',
      key: 'actual',
      render: (value: number) => <strong>{value.toLocaleString()}</strong>,
      width: screens.xs ? 100 : 150,
    },
    {
      title: 'Chênh lệch',
      key: 'difference',
      render: (_: any, record: BudgetCategory) => {
        const diff = record.estimated - record.actual;
        const exceeds = record.actual > record.estimated;
        return (
          <span style={{ color: exceeds ? '#cf1322' : '#3f8600' }}>
            {exceeds ? '+' : ''}{diff.toLocaleString()}đ
          </span>
        );
      },
      width: screens.xs ? 100 : 150,
    },
    {
      title: 'Tỷ lệ',
      key: 'percentage',
      render: (_: any, record: BudgetCategory) => {
        const pct = (record.actual / record.estimated) * 100;
        return (
          <div>
            <Progress
              percent={pct}
              size="small"
              status={pct > 100 ? 'exception' : 'active'}
              format={(p) => `${Math.round(p || 0)}%`}
            />
          </div>
        );
      },
      width: screens.xs ? 120 : 180,
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: BudgetCategory) => (
        <Space size="small">
          <Button
            type="text"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEdit(record)}
          />
          <Button
            danger
            type="text"
            icon={<DeleteOutlined />}
            size="small"
            onClick={() => handleDelete(record.id)}
          />
        </Space>
      ),
      width: 100,
    },
  ];

  return (
    <div style={{ padding: screens.xs ? '12px' : '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      {/* Header */}
      <Row gutter={[12, 12]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Ngân sách dự tính"
              value={totalEstimated}
              suffix="đ"
              valueStyle={{ fontSize: '16px' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Chi phí thực tế"
              value={totalActual}
              suffix="đ"
              valueStyle={{
                fontSize: '16px',
                color: isOverBudget ? '#cf1322' : '#3f8600',
              }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title={isOverBudget ? 'Vượt quá' : 'Còn lại'}
              value={Math.abs(totalRemaining)}
              suffix="đ"
              valueStyle={{
                fontSize: '16px',
                color: isOverBudget ? '#cf1322' : '#3f8600',
              }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Sử dụng"
              value={spendingPercentage}
              suffix="%"
              valueStyle={{
                fontSize: '16px',
                color: spendingPercentage > 100 ? '#cf1322' : '#3f8600',
              }}
            />
          </Card>
        </Col>
      </Row>

      {/* Budget Overview */}
      {isOverBudget && (
        <Alert
          message={` Cảnh báo: Bạn đã vượt quá ngân sách ${overspend.toLocaleString()} đ`}
          type="error"
          style={{ marginBottom: '24px' }}
          showIcon
        />
      )}

      {/* Progress */}
      <Card style={{ marginBottom: '24px' }}>
        <Row gutter={[12, 12]}>
          <Col xs={24} md={12}>
            <Title level={4}> Tiến độ chi phí</Title>
            <Progress
              type="circle"
              percent={Math.min(spendingPercentage, 100)}
              width={200}
              status={isOverBudget ? 'exception' : 'success'}
              format={(percent) => (
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold' }}>
                    {spendingPercentage}%
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    Sử dụng ngân sách
                  </div>
                </div>
              )}
            />
          </Col>
          <Col xs={24} md={12}>
            <Title level={4}> Phân bổ ngân sách dự tính</Title>
            {categories.length === 0 ? (
              <Empty description="Chưa có hạng mục" />
            ) : (
              <div style={{ maxHeight: '250px', overflow: 'auto' }}>
                {categories.map((cat) => {
                  const percentage = (cat.estimated / totalEstimated) * 100;
                  return (
                    <div key={cat.id} style={{ marginBottom: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <Text strong>{cat.name}</Text>
                        <Text>{Math.round(percentage)}%</Text>
                      </div>
                      <Progress
                        percent={percentage}
                        status="active"
                        strokeColor={cat.color}
                        showInfo={false}
                        size="small"
                      />
                      <div style={{ fontSize: '12px', color: '#666', marginTop: '2px' }}>
                        {cat.estimated.toLocaleString()}đ
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Col>
        </Row>
      </Card>

        <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} lg={12}>
          <Card title=" So sánh dự tính vs thực tế">
            {categories.length === 0 ? (
              <Empty description="Chưa có dữ liệu" />
            ) : (
              <ColumnChart
                xAxis={budgetData.xAxis}
                yAxis={budgetData.yAxis}
                yLabel={budgetData.yLabel}
                colors={budgetData.colors}
              />
            )}
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title=" Phân bổ ngân sách dự tính">
            {categories.length === 0 ? (
              <Empty description="Chưa có dữ liệu" />
            ) : (
              <DonutChart
                xAxis={pieData.xAxis}
                yAxis={pieData.yAxis}
                yLabel={pieData.yLabel}
                colors={pieData.colors}
                showTotal={true}
              />
            )}
          </Card>
        </Col>
      </Row>

      {/* Detailed Table */}
      <Card
        title=" Chi tiết theo hạng mục"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingId(null);
              form.resetFields();
              setShowForm(true);
            }}
          >
            Thêm hạng mục
          </Button>
        }
      >
        {categories.length === 0 ? (
          <Empty description="Chưa có hạng mục chi tiêu nào" />
        ) : (
          <Table
            columns={columns}
            dataSource={categories}
            rowKey="id"
            pagination={false}
            scroll={{ x: true }}
            summary={() => (
              <Table.Summary.Row style={{ fontWeight: 'bold', fontSize: '14px' }}>
                <Table.Summary.Cell index={0}>Tổng cộng</Table.Summary.Cell>
                <Table.Summary.Cell index={1}>{totalEstimated.toLocaleString()}đ</Table.Summary.Cell>
                <Table.Summary.Cell index={2}>{totalActual.toLocaleString()}đ</Table.Summary.Cell>
                <Table.Summary.Cell index={3}>
                  <span style={{ color: isOverBudget ? '#cf1322' : '#3f8600' }}>
                    {isOverBudget ? '+' : ''}{totalRemaining.toLocaleString()}đ
                  </span>
                </Table.Summary.Cell>
                <Table.Summary.Cell index={4}>{spendingPercentage}%</Table.Summary.Cell>
                <Table.Summary.Cell index={5} />
              </Table.Summary.Row>
            )}
          />
        )}
      </Card>

      {/* Add/Edit Modal */}
      <Modal
        title={editingId ? 'Sửa hạng mục chi phí' : 'Thêm hạng mục chi phí mới'}
        open={showForm}
        onCancel={() => {
          setShowForm(false);
          setEditingId(null);
          form.resetFields();
        }}
        width={screens.xs ? '100%' : 500}
        footer={null}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleAddCategory}
        >
          <Form.Item
            name="name"
            label="Tên hạng mục"
            rules={[{ required: true, message: 'Vui lòng nhập tên hạng mục' }]}
          >
            <Input placeholder="Ví dụ: Ăn uống, Lưu trú..." />
          </Form.Item>

          <Form.Item
            name="estimated"
            label="Ngân sách dự tính (VNĐ)"
            rules={[{ required: true, message: 'Vui lòng nhập ngân sách dự tính' }]}
            initialValue={0}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => parseInt(value?.replace(/,/g, '') || '0', 10) as any}
            />
          </Form.Item>

          <Form.Item
            name="actual"
            label="Chi phí thực tế (VNĐ)"
            rules={[{ required: true, message: 'Vui lòng nhập chi phí thực tế' }]}
            initialValue={0}
          >
            <InputNumber
              style={{ width: '100%' }}
              min={0}
              formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={(value) => parseInt(value?.replace(/,/g, '') || '0', 10) as any}
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block size="large">
              {editingId ? 'Cập nhật' : 'Thêm hạng mục'}
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
