import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Table, Button, Modal, Form, Input, DatePicker, Select, message, Space, Descriptions } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';
import { getDiplomaInfos, createDiplomaInfo, updateDiplomaInfo, deleteDiplomaInfo, getGraduationDecisions, getDiplomaFields } from '@/services/diploma';
import { DiplomaInfo, GraduationDecision, DiplomaField } from '@/models/diploma';
import dayjs from 'dayjs';

const DiplomaInfoManagement: React.FC = () => {
  const [data, setData] = useState<DiplomaInfo[]>([]);
  const [decisions, setDecisions] = useState<GraduationDecision[]>([]);
  const [fields, setFields] = useState<DiplomaField[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<DiplomaInfo | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<DiplomaInfo | null>(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    setLoading(true);
    try {
      const [infosResponse, decisionsResponse, fieldsResponse] = await Promise.all([
        getDiplomaInfos(),
        getGraduationDecisions(),
        getDiplomaFields(),
      ]);
      setData(infosResponse.data);
      setDecisions(decisionsResponse.data);
      setFields(fieldsResponse.data);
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

  const handleEdit = (record: DiplomaInfo) => {
    setEditingRecord(record);
    const formData: any = {
      ...record,
      birthDate: dayjs(record.birthDate),
    };
    // Add additional fields to form
    fields.forEach(field => {
      if (record.additionalFields[field.name]) {
        if (field.type === 'date') {
          formData[field.name] = dayjs(record.additionalFields[field.name]);
        } else {
          formData[field.name] = record.additionalFields[field.name];
        }
      }
    });
    form.setFieldsValue(formData);
    setModalVisible(true);
  };

  const handleViewDetail = (record: DiplomaInfo) => {
    setSelectedRecord(record);
    setDetailModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteDiplomaInfo(id);
      message.success('Xóa thành công');
      fetchData();
    } catch (error) {
      message.error('Lỗi khi xóa');
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();
      const submitData: any = {
        diplomaNumber: values.diplomaNumber,
        studentId: values.studentId,
        fullName: values.fullName,
        birthDate: values.birthDate.format('YYYY-MM-DD'),
        graduationDecisionId: values.graduationDecisionId,
        additionalFields: {},
      };

      // Process additional fields
      fields.forEach(field => {
        if (values[field.name] !== undefined) {
          if (field.type === 'date') {
            submitData.additionalFields[field.name] = values[field.name].format('YYYY-MM-DD');
          } else {
            submitData.additionalFields[field.name] = values[field.name];
          }
        }
      });

      if (editingRecord) {
        await updateDiplomaInfo(editingRecord.id, submitData);
        message.success('Cập nhật thành công');
      } else {
        await createDiplomaInfo(submitData);
        message.success('Tạo mới thành công');
      }
      setModalVisible(false);
      fetchData();
    } catch (error) {
      message.error('Lỗi khi lưu');
    }
  };

  const renderFieldValue = (field: DiplomaField, value: any) => {
    if (value === undefined || value === null) return '-';
    if (field.type === 'date') return dayjs(value).format('DD/MM/YYYY');
    if (field.type === 'number') return value.toString();
    return value;
  };

  const columns = [
    {
      title: 'Số vào sổ',
      dataIndex: 'sequenceNumber',
      key: 'sequenceNumber',
    },
    {
      title: 'Số hiệu văn bằng',
      dataIndex: 'diplomaNumber',
      key: 'diplomaNumber',
    },
    {
      title: 'Mã SV',
      dataIndex: 'studentId',
      key: 'studentId',
    },
    {
      title: 'Họ tên',
      dataIndex: 'fullName',
      key: 'fullName',
    },
    {
      title: 'Ngày sinh',
      dataIndex: 'birthDate',
      key: 'birthDate',
      render: (text: string) => dayjs(text).format('DD/MM/YYYY'),
    },
    {
      title: 'Quyết định',
      dataIndex: 'graduationDecisionId',
      key: 'graduationDecisionId',
      render: (decisionId: string) => {
        const decision = decisions.find(d => d.id === decisionId);
        return decision ? decision.decisionNumber : '';
      },
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: DiplomaInfo) => (
        <Space>
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => handleViewDetail(record)}
          >
            Chi tiết
          </Button>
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

  const getFormItems = () => {
    const items = [
      ...(editingRecord ? [
        <Form.Item
          key="sequenceNumber"
          name="sequenceNumber"
          label="Số vào sổ"
        >
          <Input disabled />
        </Form.Item>
      ] : []),
      <Form.Item
        key="diplomaNumber"
        name="diplomaNumber"
        label="Số hiệu văn bằng"
        rules={[{ required: true, message: 'Vui lòng nhập số hiệu văn bằng' }]}
      >
        <Input />
      </Form.Item>,
      <Form.Item
        key="studentId"
        name="studentId"
        label="Mã sinh viên"
        rules={[{ required: true, message: 'Vui lòng nhập mã sinh viên' }]}
      >
        <Input />
      </Form.Item>,
      <Form.Item
        key="fullName"
        name="fullName"
        label="Họ tên"
        rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}
      >
        <Input />
      </Form.Item>,
      <Form.Item
        key="birthDate"
        name="birthDate"
        label="Ngày sinh"
        rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
      >
        <DatePicker format="DD/MM/YYYY" />
      </Form.Item>,
      <Form.Item
        key="graduationDecisionId"
        name="graduationDecisionId"
        label="Quyết định tốt nghiệp"
        rules={[{ required: true, message: 'Vui lòng chọn quyết định tốt nghiệp' }]}
      >
        <Select>
          {decisions.map(decision => (
            <Select.Option key={decision.id} value={decision.id}>
              {decision.decisionNumber} - {decision.summary}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>,
    ];

    fields.forEach(field => {
      let inputComponent;
      if (field.type === 'date') {
        inputComponent = <DatePicker format="DD/MM/YYYY" />;
      } else if (field.type === 'number') {
        inputComponent = <Input type="number" />;
      } else {
        inputComponent = <Input />;
      }

      items.push(
        <Form.Item
          key={field.name}
          name={field.name}
          label={field.name}
          rules={field.required ? [{ required: true, message: `Vui lòng nhập ${field.name}` }] : []}
        >
          {inputComponent}
        </Form.Item>
      );
    });

    return items;
  };

  return (
    <PageContainer>
      <Card>
        <div style={{ marginBottom: 16 }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            Thêm thông tin văn bằng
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
        title={editingRecord ? 'Sửa thông tin văn bằng' : 'Thêm thông tin văn bằng'}
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical">
          {getFormItems()}
        </Form>
      </Modal>

      <Modal
        title="Chi tiết văn bằng"
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={800}
      >
        {selectedRecord && (
          <Descriptions bordered column={2}>
            <Descriptions.Item label="Số vào sổ">{selectedRecord.sequenceNumber}</Descriptions.Item>
            <Descriptions.Item label="Số hiệu văn bằng">{selectedRecord.diplomaNumber}</Descriptions.Item>
            <Descriptions.Item label="Mã sinh viên">{selectedRecord.studentId}</Descriptions.Item>
            <Descriptions.Item label="Họ tên">{selectedRecord.fullName}</Descriptions.Item>
            <Descriptions.Item label="Ngày sinh">{dayjs(selectedRecord.birthDate).format('DD/MM/YYYY')}</Descriptions.Item>
            <Descriptions.Item label="Quyết định">
              {decisions.find(d => d.id === selectedRecord.graduationDecisionId)?.decisionNumber}
            </Descriptions.Item>
            {fields.map(field => (
              <Descriptions.Item key={field.id} label={field.name}>
                {renderFieldValue(field, selectedRecord.additionalFields[field.name])}
              </Descriptions.Item>
            ))}
          </Descriptions>
        )}
      </Modal>
    </PageContainer>
  );
};

export default DiplomaInfoManagement;