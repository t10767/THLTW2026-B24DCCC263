import React, { useState } from 'react';
import {
  Card,
  Row,
  Col,
  Button,
  Drawer,
  Form,
  Input,
  Select,
  InputNumber,
  DatePicker,
  Space,
  Popconfirm,
  Tag,
  Progress,
  Segmented,
  message,
  Empty,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { Goal, calculateGoalProgress } from '@/models/fitness';
import { useFitnessGoals } from '@/hooks/useFitness';
import styles from './goal-management.less';

export default function GoalManagement() {
  const { goals, addGoal, updateGoal, deleteGoal } = useFitnessGoals();
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [form] = Form.useForm();
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [editingValueId, setEditingValueId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState<number | null>(null);

  const handleAddClick = () => {
    setEditingGoal(null);
    form.resetFields();
    setIsDrawerVisible(true);
  };

  const handleDrawerClose = () => {
    setIsDrawerVisible(false);
    form.resetFields();
  };

  const handleDrawerOk = async () => {
    try {
      const values = await form.validateFields();
      const newGoal: Goal = {
        id: editingGoal?.id || `goal-${Date.now()}`,
        name: values.name,
        type: values.type,
        targetValue: values.targetValue,
        currentValue: editingGoal?.currentValue || 0,
        unit: values.unit,
        deadline: values.deadline.format('YYYY-MM-DD'),
        status: editingGoal?.status || 'In Progress',
        createdDate: editingGoal?.createdDate || new Date().toISOString().split('T')[0],
      };

      if (editingGoal) {
        updateGoal(newGoal);
        message.success('Cập nhật mục tiêu thành công');
      } else {
        addGoal(newGoal);
        message.success('Thêm mục tiêu thành công');
      }

      setIsDrawerVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const handleDeleteClick = (id: string) => {
    deleteGoal(id);
    message.success('Xóa mục tiêu thành công');
  };

  const handleValueChange = (goal: Goal) => {
    if (editingValueId === goal.id && editingValue !== null) {
      const updatedGoal = { ...goal, currentValue: editingValue };
      updateGoal(updatedGoal);
      message.success('Cập nhật giá trị thành công');
      setEditingValueId(null);
      setEditingValue(null);
    }
  };

  const handleEditValue = (goal: Goal) => {
    setEditingValueId(goal.id);
    setEditingValue(goal.currentValue);
  };

  // Filter goals
  let filteredGoals = goals;
  if (statusFilter !== 'All') {
    filteredGoals = goals.filter((goal) => goal.status === statusFilter);
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'In Progress': 'processing',
      'Achieved': 'success',
      'Cancelled': 'default',
    };
    return colors[status] || 'default';
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'Weight Loss': 'volcano',
      'Muscle Gain': 'gold',
      'Endurance': 'cyan',
      'Other': 'default',
    };
    return colors[type] || 'default';
  };

  return (
    <div className={styles.goalManagement}>
      {/* Header */}
      <Card className={styles.headerCard}>
        <Row justify="space-between" align="middle">
          <Col>
            <h2>Quản lý mục tiêu</h2>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddClick}
              size="large"
            >
              Thêm mục tiêu
            </Button>
          </Col>
        </Row>
      </Card>

      {/* Filter by Status */}
      <Card className={styles.filterCard}>
        <Segmented
          value={statusFilter}
          onChange={(value) => setStatusFilter(String(value))}
          options={[
            { label: 'Tất cả', value: 'All' },
            { label: 'Đang thực hiện', value: 'In Progress' },
            { label: 'Đã đạt', value: 'Achieved' },
            { label: 'Đã hủy', value: 'Cancelled' },
          ]}
          block
        />
      </Card>

      {/* Goals Grid */}
      {filteredGoals.length > 0 ? (
        <Row gutter={[16, 16]}>
          {filteredGoals.map((goal) => {
            const progress = calculateGoalProgress(goal.currentValue, goal.targetValue);
            const isEditing = editingValueId === goal.id;

            return (
              <Col xs={24} sm={12} lg={8} key={goal.id}>
                <Card className={styles.goalCard}>
                  {/* Header */}
                  <div className={styles.cardHeader}>
                    <h3 className={styles.goalName}>{goal.name}</h3>
                    <Popconfirm
                      title="Xác nhận xóa"
                      description="Bạn có chắc chắn muốn xóa mục tiêu này?"
                      onConfirm={() => handleDeleteClick(goal.id)}
                      okText="Xóa"
                      cancelText="Hủy"
                    >
                      <Button
                        type="primary"
                        danger
                        size="small"
                        icon={<DeleteOutlined />}
                      />
                    </Popconfirm>
                  </div>

                  {/* Tags */}
                  <div className={styles.tags}>
                    <Tag color={getTypeColor(goal.type)}>{goal.type}</Tag>
                    <Tag color={getStatusColor(goal.status)}>{goal.status}</Tag>
                  </div>

                  {/* Value Display */}
                  <div className={styles.valueSection}>
                    <div className={styles.valueRow}>
                      <span className={styles.label}>Mục tiêu:</span>
                      <strong>{goal.targetValue} {goal.unit}</strong>
                    </div>
                    <div className={styles.valueRow}>
                      <span className={styles.label}>Hiện tại:</span>
                      {isEditing ? (
                        <Space>
                          <InputNumber
                            value={editingValue}
                            onChange={(value) => setEditingValue(value || 0)}
                            size="small"
                            style={{ width: 80 }}
                          />
                          <Button
                            size="small"
                            type="primary"
                            onClick={() => handleValueChange(goal)}
                          >
                            Lưu
                          </Button>
                          <Button
                            size="small"
                            onClick={() => {
                              setEditingValueId(null);
                              setEditingValue(null);
                            }}
                          >
                            Hủy
                          </Button>
                        </Space>
                      ) : (
                        <Button
                          type="link"
                          onClick={() => handleEditValue(goal)}
                          className={styles.valueButton}
                        >
                          <strong>{goal.currentValue} {goal.unit}</strong>
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className={styles.progressSection}>
                    <div className={styles.progressLabel}>
                      Hoàn thành: {progress}%
                    </div>
                    <Progress
                      percent={progress}
                      status={
                        goal.status === 'Achieved'
                          ? 'success'
                          : goal.status === 'Cancelled'
                            ? 'exception'
                            : 'active'
                      }
                    />
                  </div>

                  {/* Deadline */}
                  <div className={styles.deadline}>
                    <span className={styles.label}>Deadline:</span>
                    <strong>
                      {new Date(goal.deadline).toLocaleDateString('vi-VN')}
                    </strong>
                  </div>
                </Card>
              </Col>
            );
          })}
        </Row>
      ) : (
        <Card>
          <Empty
            description="Không có mục tiêu"
            style={{ marginTop: 48, marginBottom: 48 }}
          />
        </Card>
      )}

      {/* Drawer */}
      <Drawer
        title={editingGoal ? 'Sửa mục tiêu' : 'Thêm mục tiêu mới'}
        placement="right"
        onClose={handleDrawerClose}
        open={isDrawerVisible}
        width={400}
        footer={
          <Space style={{ float: 'right' }}>
            <Button onClick={handleDrawerClose}>Hủy</Button>
            <Button type="primary" onClick={handleDrawerOk}>
              {editingGoal ? 'Cập nhật' : 'Thêm'}
            </Button>
          </Space>
        }
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Tên mục tiêu"
            name="name"
            rules={[{ required: true, message: 'Vui lòng nhập tên mục tiêu' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Loại mục tiêu"
            name="type"
            rules={[{ required: true, message: 'Vui lòng chọn loại mục tiêu' }]}
          >
            <Select
              options={[
                { label: 'Giảm cân', value: 'Weight Loss' },
                { label: 'Tăng cơ', value: 'Muscle Gain' },
                { label: 'Cải thiện sức bền', value: 'Endurance' },
                { label: 'Khác', value: 'Other' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Giá trị mục tiêu"
            name="targetValue"
            rules={[{ required: true, message: 'Vui lòng nhập giá trị mục tiêu' }]}
          >
            <InputNumber min={0} step={0.1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Đơn vị"
            name="unit"
            rules={[{ required: true, message: 'Vui lòng nhập đơn vị' }]}
          >
            <Input placeholder="e.g., kg, cm, km" />
          </Form.Item>

          <Form.Item
            label="Deadline"
            name="deadline"
            rules={[{ required: true, message: 'Vui lòng chọn deadline' }]}
          >
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  );
}
