import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Table, Button, Modal, Form, Input, DatePicker, Select, message, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { getGraduationDecisions, createGraduationDecision, updateGraduationDecision, deleteGraduationDecision, getDiplomaBooks } from '@/services/diploma';
import { GraduationDecision, DiplomaBook } from '@/models/diploma';
import dayjs from 'dayjs';

const GraduationDecisionManagement: React.FC = () => {
  const [data, setData] = useState<GraduationDecision[]>([]);
  const [books, setBooks] = useState<DiplomaBook[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<GraduationDecision | null>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [decisionsResponse, booksResponse] = await Promise.all([
        getGraduationDecisions(),
        getDiplomaBooks(),
      ]);
      setData(decisionsResponse.data);
      setBooks(booksResponse.data);
    } catch (error) {
      message.error('Lỗi khi tải dữ liệu');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setEditingRecord(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: GraduationDecision) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
      issueDate: dayjs(record.issueDate),
    });
    setModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteGraduationDecision(id);
      message.success('Xóa thành công');
      fetchData();
    } catch (error) {
      message.error('Lỗi khi xóa');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const submitData = {
        ...values,
        issueDate: values.issueDate.format('YYYY-MM-DD'),
      };
      if (editingRecord) {
        await updateGraduationDecision(editingRecord.id, submitData);
        message.success('Cập nhật thành công');
      } else {
        await createGraduationDecision(submitData);
        message.success('Tạo mới thành công');
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      message.error('Lỗi khi lưu');
    }
  };

  const columns = [
    {
      title: 'Số QĐ',
      dataIndex: 'decisionNumber',
      key: 'decisionNumber',
    },
    {
      title: 'Ngày ban hành',
      dataIndex: 'issueDate',
      key: 'issueDate',
      render: (text: string) => dayjs(text).format('DD/MM/YYYY'),
    },
    {
      title: 'Trích yếu',
      dataIndex: 'summary',
      key: 'summary',
    },
    {
      title: 'Sổ văn bằng',
      dataIndex: 'diplomaBookId',
      key: 'diplomaBookId',
      render: (bookId: string) => {
        const book = books.find(b => b.id === bookId);
        return book ? `Năm ${book.year}` : '';
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: GraduationDecision) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Sửa
          </Button>
          <Button
            type="link"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            Thêm quyết định tốt nghiệp
          </Button>
        </div>
        <Table
          columns={columns}
          dataSource={data}
          rowKey="id"
          loading={loading}
        />
      </Card>

      <Modal
        title={editingRecord ? 'Sửa quyết định tốt nghiệp' : 'Thêm quyết định tốt nghiệp'}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="decisionNumber"
            label="Số QĐ"
            rules={[{ required: true, message: 'Vui lòng nhập số QĐ' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="issueDate"
            label="Ngày ban hành"
            rules={[{ required: true, message: 'Vui lòng chọn ngày ban hành' }]}
          >
            <DatePicker format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item
            name="summary"
            label="Trích yếu"
            rules={[{ required: true, message: 'Vui lòng nhập trích yếu' }]}
          >
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item
            name="diplomaBookId"
            label="Sổ văn bằng"
            rules={[{ required: true, message: 'Vui lòng chọn sổ văn bằng' }]}
          >
            <Select>
              {books.map(book => (
                <Select.Option key={book.id} value={book.id}>
                  Năm {book.year}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </PageContainer>
  );
};

export default GraduationDecisionManagement;