import { useEffect, useState } from 'react';
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  DatePicker,
  InputNumber,
  message,
  Card,
} from 'antd';
import dayjs from 'dayjs';

interface StudyItem {
  id: number;
  subject: string;
  date: string;
  duration: number;
  content: string;
  note: string; // ✅ thêm ghi chú
}

const Bai2 = () => {
  const [data, setData] = useState<StudyItem[]>([]);
  const [visible, setVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<StudyItem | null>(null);
  const [monthlyGoal, setMonthlyGoal] = useState<number>(0);
  const [form] = Form.useForm();

  // Load dữ liệu
  useEffect(() => {
    const storedData = localStorage.getItem('studyData');
    const storedGoal = localStorage.getItem('monthlyGoal');

    if (storedData) setData(JSON.parse(storedData));
    if (storedGoal) setMonthlyGoal(Number(storedGoal));
  }, []);

  // Lưu dữ liệu
  useEffect(() => {
    localStorage.setItem('studyData', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('monthlyGoal', monthlyGoal.toString());
  }, [monthlyGoal]);

  // Thêm hoặc sửa
  const handleSubmit = (values: any) => {
    const newItem: StudyItem = {
      id: editingItem ? editingItem.id : Date.now(),
      subject: values.subject,
      date: values.date.format('YYYY-MM-DD'),
      duration: values.duration,
      content: values.content,
      note: values.note,
    };

    if (editingItem) {
      setData(data.map(item => (item.id === editingItem.id ? newItem : item)));
      message.success('Cập nhật thành công');
    } else {
      setData([...data, newItem]);
      message.success('Thêm thành công');
    }

    setVisible(false);
    setEditingItem(null);
    form.resetFields();
  };

  // Sửa
  const handleEdit = (record: StudyItem) => {
    setEditingItem(record);
    form.setFieldsValue({
      ...record,
      date: dayjs(record.date),
    });
    setVisible(true);
  };

  // Xoá
  const handleDelete = (id: number) => {
    setData(data.filter(item => item.id !== id));
    message.success('Xoá thành công');
  };

  const totalStudyTime = data.reduce((sum, item) => sum + item.duration, 0);

  const columns = [
    { title: 'Môn học', dataIndex: 'subject' },
    { title: 'Ngày', dataIndex: 'date' },
    { title: 'Thời lượng (giờ)', dataIndex: 'duration' },
    { title: 'Nội dung', dataIndex: 'content' },
    { title: 'Ghi chú', dataIndex: 'note' }, // ✅ hiển thị ghi chú
    {
      title: 'Hành động',
      render: (_: any, record: StudyItem) => (
        <>
          <Button
            type="primary"
            size="small"
            onClick={() => handleEdit(record)}
            style={{ marginRight: 8 }}
          >
            Sửa
          </Button>

          <Button
            danger
            size="small"
            onClick={() => handleDelete(record.id)}
          >
            Xoá
          </Button>
        </>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý thời gian học tập</h2>

      <Button type="primary" onClick={() => setVisible(true)}>
        Thêm buổi học
      </Button>

      <Table
        style={{ marginTop: 20 }}
        dataSource={data}
        columns={columns}
        rowKey="id"
      />

      {/* MỤC TIÊU THÁNG */}
      <Card style={{ marginTop: 20 }}>
        <h3>Thiết lập mục tiêu tháng</h3>

        <InputNumber
          min={0}
          value={monthlyGoal}
          onChange={(value) => setMonthlyGoal(value || 0)}
        />{' '}
        giờ

        <p style={{ marginTop: 10 }}>
          Tổng giờ đã học: <b>{totalStudyTime}</b> giờ
        </p>

        <p>
          Trạng thái:{' '}
          {monthlyGoal > 0 && totalStudyTime >= monthlyGoal ? (
            <span style={{ color: 'green' }}>Đã đạt mục tiêu ✅</span>
          ) : (
            <span style={{ color: 'red' }}>Chưa đạt ❌</span>
          )}
        </p>
      </Card>

      {/* MODAL */}
      <Modal
        title={editingItem ? 'Sửa buổi học' : 'Thêm buổi học'}
        visible={visible}
        onCancel={() => {
          setVisible(false);
          setEditingItem(null);
          form.resetFields();
        }}
        onOk={() => form.submit()}
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical">
          <Form.Item
            name="subject"
            label="Môn học"
            rules={[{ required: true, message: 'Nhập môn học' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="date"
            label="Ngày học"
            rules={[{ required: true, message: 'Chọn ngày' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="duration"
            label="Thời lượng (giờ)"
            rules={[{ required: true, message: 'Nhập số giờ' }]}
          >
            <InputNumber min={1} style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="content"
            label="Nội dung"
            rules={[{ required: true, message: 'Nhập nội dung' }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            name="note"
            label="Ghi chú"
          >
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Bai2;
  