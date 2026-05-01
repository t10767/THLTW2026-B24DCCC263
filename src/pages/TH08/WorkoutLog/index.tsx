import React, { useState } from 'react';
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  InputNumber,
  DatePicker,
  Space,
  Popconfirm,
  Row,
  Col,
  Tag,
  message,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { WorkoutLog as WorkoutLogType } from '@/models/fitness';
import { useFitnessWorkouts } from '@/hooks/useFitness';
import styles from './workout-log.less';

export default function WorkoutLogPage() {
  const { workouts, addWorkout, updateWorkout, deleteWorkout } = useFitnessWorkouts();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState<WorkoutLogType | null>(null);
  const [form] = Form.useForm();
  const [searchText, setSearchText] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs | null, dayjs.Dayjs | null] | null>(null);

  const handleAddClick = () => {
    setEditingWorkout(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditClick = (workout: WorkoutLogType) => {
    setEditingWorkout(workout);
    form.setFieldsValue({
      date: dayjs(workout.date),
      type: workout.type,
      duration: workout.duration,
      calories: workout.calories,
      notes: workout.notes,
      status: workout.status,
    });
    setIsModalVisible(true);
  };

  const handleDeleteClick = (id: string) => {
    deleteWorkout(id);
    message.success('Xóa buổi tập thành công');
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const newWorkout: WorkoutLogType = {
        id: editingWorkout?.id || `workout-${Date.now()}`,
        date: values.date.format('YYYY-MM-DD'),
        type: values.type,
        duration: values.duration,
        calories: values.calories,
        notes: values.notes || '',
        status: values.status,
      };

      if (editingWorkout) {
        updateWorkout(newWorkout);
        message.success('Cập nhật buổi tập thành công');
      } else {
        addWorkout(newWorkout);
        message.success('Thêm buổi tập thành công');
      }

      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // Filter workouts
  let filteredWorkouts = workouts.filter((workout) => {
    const matchesSearch =
      !searchText ||
      workout.type.toLowerCase().includes(searchText.toLowerCase()) ||
      workout.notes.toLowerCase().includes(searchText.toLowerCase());

    const matchesType = !filterType || workout.type === filterType;

    const matchesDateRange =
      !dateRange ||
      !dateRange[0] ||
      !dateRange[1] ||
      (new Date(workout.date) >= dateRange[0].toDate() &&
        new Date(workout.date) <= dateRange[1].toDate());

    return matchesSearch && matchesType && matchesDateRange;
  });

  // Sort by date descending
  filteredWorkouts = filteredWorkouts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const getWorkoutTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      Cardio: 'volcano',
      Strength: 'gold',
      Yoga: 'cyan',
      HIIT: 'red',
      Other: 'default',
    };
    return colors[type] || 'default';
  };

  const columns = [
    {
      title: 'Ngày',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => new Date(date).toLocaleDateString('vi-VN'),
      width: 120,
    },
    {
      title: 'Loại bài tập',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => <Tag color={getWorkoutTypeColor(type)}>{type}</Tag>,
      width: 120,
    },
    {
      title: 'Thời lượng (phút)',
      dataIndex: 'duration',
      key: 'duration',
      width: 130,
    },
    {
      title: 'Calo đốt',
      dataIndex: 'calories',
      key: 'calories',
      width: 100,
    },
    {
      title: 'Ghi chú',
      dataIndex: 'notes',
      key: 'notes',
      width: 200,
      render: (notes: string) => (
        <span className={styles.noteText} title={notes}>
          {notes}
        </span>
      ),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Completed' ? 'green' : 'red'}>{status}</Tag>
      ),
      width: 100,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 100,
      render: (_: unknown, record: WorkoutLogType) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditClick(record)}
          />
          <Popconfirm
            title="Xác nhận xóa"
            description="Bạn có chắc chắn muốn xóa buổi tập này?"
            onConfirm={() => handleDeleteClick(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button type="primary" danger size="small" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.workoutLog}>
      <Card title="Nhật ký tập luyện">
        {/* Filters */}
        <Row gutter={[16, 16]} className={styles.filterRow}>
          <Col xs={24} sm={12} lg={6}>
            <Input
              placeholder="Tìm kiếm bài tập..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Select
              placeholder="Lọc loại bài tập"
              allowClear
              value={filterType}
              onChange={(value) => setFilterType(value)}
              options={[
                { label: 'Cardio', value: 'Cardio' },
                { label: 'Strength', value: 'Strength' },
                { label: 'Yoga', value: 'Yoga' },
                { label: 'HIIT', value: 'HIIT' },
                { label: 'Other', value: 'Other' },
              ]}
            />
          </Col>
          <Col xs={24} sm={12} lg={8}>
            <DatePicker.RangePicker
              style={{ width: '100%' }}
              format="DD/MM/YYYY"
              placeholder={['Từ ngày', 'Đến ngày']}
              onChange={(dates) =>
                setDateRange(
                  dates && dates[0] && dates[1] ? [dates[0], dates[1]] : null
                )
              }
            />
          </Col>
          <Col xs={24} sm={12} lg={4}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddClick}
              block
            >
              Thêm buổi tập
            </Button>
          </Col>
        </Row>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredWorkouts}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
          className={styles.table}
        />
      </Card>

      {/* Modal */}
      <Modal
        title={editingWorkout ? 'Sửa buổi tập' : 'Thêm buổi tập mới'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            label="Ngày tập"
            name="date"
            rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
          >
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Loại bài tập"
            name="type"
            rules={[{ required: true, message: 'Vui lòng chọn loại bài tập' }]}
          >
            <Select
              options={[
                { label: 'Cardio', value: 'Cardio' },
                { label: 'Strength', value: 'Strength' },
                { label: 'Yoga', value: 'Yoga' },
                { label: 'HIIT', value: 'HIIT' },
                { label: 'Other', value: 'Other' },
              ]}
            />
          </Form.Item>

          <Form.Item
            label="Thời lượng (phút)"
            name="duration"
            rules={[{ required: true, message: 'Vui lòng nhập thời lượng' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Calo đốt"
            name="calories"
            rules={[{ required: true, message: 'Vui lòng nhập calo' }]}
          >
            <InputNumber min={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item label="Ghi chú" name="notes">
            <Input.TextArea rows={3} />
          </Form.Item>

          <Form.Item
            label="Trạng thái"
            name="status"
            rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
          >
            <Select
              options={[
                { label: 'Hoàn thành', value: 'Completed' },
                { label: 'Bỏ lỡ', value: 'Missed' },
              ]}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
