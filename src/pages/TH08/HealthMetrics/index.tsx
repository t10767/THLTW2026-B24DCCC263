import React, { useState } from 'react';
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Input,
  InputNumber,
  DatePicker,
  Space,
  Popconfirm,
  Row,
  Col,
  Tag,
  message,
  Tooltip,
} from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, InfoCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { HealthMetrics as HealthMetricsType, calculateBMI, getBMIClassification } from '@/models/fitness';
import { useFitnessMetrics } from '@/hooks/useFitness';
import styles from './health-metrics.less';

export default function HealthMetricsPage() {
  const { metrics, addMetric, updateMetric, deleteMetric } = useFitnessMetrics();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingMetric, setEditingMetric] = useState<HealthMetricsType | null>(null);
  const [form] = Form.useForm();

  const handleAddClick = () => {
    setEditingMetric(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditClick = (metric: HealthMetricsType) => {
    setEditingMetric(metric);
    form.setFieldsValue({
      date: dayjs(metric.date),
      weight: metric.weight,
      height: metric.height,
      restingHeartRate: metric.restingHeartRate,
      sleepHours: metric.sleepHours,
    });
    setIsModalVisible(true);
  };

  const handleDeleteClick = (id: string) => {
    deleteMetric(id);
    message.success('Xóa chỉ số sức khỏe thành công');
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const bmi = calculateBMI(values.weight, values.height);

      const newMetric: HealthMetricsType = {
        id: editingMetric?.id || `metric-${Date.now()}`,
        date: values.date.format('YYYY-MM-DD'),
        weight: values.weight,
        height: values.height,
        bmi: bmi,
        restingHeartRate: values.restingHeartRate,
        sleepHours: values.sleepHours,
      };

      if (editingMetric) {
        updateMetric(newMetric);
        message.success('Cập nhật chỉ số sức khỏe thành công');
      } else {
        addMetric(newMetric);
        message.success('Thêm chỉ số sức khỏe thành công');
      }

      setIsModalVisible(false);
      form.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // Sort by date descending
  const sortedMetrics = [...metrics].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const getBMIColor = (bmi: number) => {
    const classification = getBMIClassification(bmi);
    return classification?.color || '#1890ff';
  };

  const getBMITag = (bmi: number) => {
    const classification = getBMIClassification(bmi);
    return classification?.classification || 'N/A';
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
      title: 'Cân nặng (kg)',
      dataIndex: 'weight',
      key: 'weight',
      width: 120,
    },
    {
      title: 'Chiều cao (cm)',
      dataIndex: 'height',
      key: 'height',
      width: 120,
    },
    {
      title: (
        <Tooltip title="BMI = Cân nặng (kg) / (Chiều cao (m))²">
          BMI <InfoCircleOutlined />
        </Tooltip>
      ),
      dataIndex: 'bmi',
      key: 'bmi',
      render: (bmi: number) => (
        <Space>
          <span>{bmi}</span>
          <Tag color={getBMIColor(bmi)}>{getBMITag(bmi)}</Tag>
        </Space>
      ),
      width: 200,
    },
    {
      title: 'Nhịp tim (bpm)',
      dataIndex: 'restingHeartRate',
      key: 'restingHeartRate',
      width: 130,
    },
    {
      title: 'Giờ ngủ (h)',
      dataIndex: 'sleepHours',
      key: 'sleepHours',
      width: 100,
    },
    {
      title: 'Hành động',
      key: 'action',
      width: 100,
      render: (_: unknown, record: HealthMetricsType) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditClick(record)}
          />
          <Popconfirm
            title="Xác nhận xóa"
            description="Bạn có chắc chắn muốn xóa chỉ số này?"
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
    <div className={styles.healthMetrics}>
      <Card title="Nhật ký chỉ số sức khỏe">
        {/* BMI Classification Info */}
        <div className={styles.bmiInfo}>
          <Row gutter={16}>
            <Col xs={24} sm={6}>
              <div className={styles.bmiLevel}>
                <Tag color="#1890ff">Thiếu cân: &lt; 18.5</Tag>
              </div>
            </Col>
            <Col xs={24} sm={6}>
              <div className={styles.bmiLevel}>
                <Tag color="#52c41a">Bình thường: 18.5 - 24.9</Tag>
              </div>
            </Col>
            <Col xs={24} sm={6}>
              <div className={styles.bmiLevel}>
                <Tag color="#faad14">Thừa cân: 25 - 29.9</Tag>
              </div>
            </Col>
            <Col xs={24} sm={6}>
              <div className={styles.bmiLevel}>
                <Tag color="#f5222d">Béo phì: ≥ 30</Tag>
              </div>
            </Col>
          </Row>
        </div>

        {/* Add Button */}
        <Row gutter={[16, 16]} className={styles.buttonRow}>
          <Col xs={24}>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={handleAddClick}
            >
              Thêm chỉ số sức khỏe
            </Button>
          </Col>
        </Row>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={sortedMetrics}
          rowKey="id"
          pagination={{ pageSize: 10 }}
          scroll={{ x: 1200 }}
          className={styles.table}
        />
      </Card>

      {/* Modal */}
      <Modal
        title={editingMetric ? 'Sửa chỉ số sức khỏe' : 'Thêm chỉ số sức khỏe mới'}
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
            label="Ngày"
            name="date"
            rules={[{ required: true, message: 'Vui lòng chọn ngày' }]}
          >
            <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Cân nặng (kg)"
            name="weight"
            rules={[{ required: true, message: 'Vui lòng nhập cân nặng' }]}
          >
            <InputNumber
              min={0}
              step={0.1}
              precision={1}
              style={{ width: '100%' }}
            />
          </Form.Item>

          <Form.Item
            label="Chiều cao (cm)"
            name="height"
            rules={[{ required: true, message: 'Vui lòng nhập chiều cao' }]}
          >
            <InputNumber min={0} precision={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Nhịp tim lúc nghỉ (bpm)"
            name="restingHeartRate"
            rules={[{ required: true, message: 'Vui lòng nhập nhịp tim' }]}
          >
            <InputNumber min={0} precision={0} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            label="Giờ ngủ (h)"
            name="sleepHours"
            rules={[{ required: true, message: 'Vui lòng nhập số giờ ngủ' }]}
          >
            <InputNumber
              min={0}
              max={24}
              step={0.5}
              precision={1}
              style={{ width: '100%' }}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
