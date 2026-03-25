import React, { useState } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Card, Form, Input, DatePicker, Button, Table, message, Descriptions, Modal } from 'antd';
import { SearchOutlined, EyeOutlined } from '@ant-design/icons';
import { searchDiplomas } from '@/services/diploma';
import { SearchDiplomaParams, SearchResult } from '@/models/diploma';
import dayjs from 'dayjs';

const DiplomaSearch: React.FC = () => {
  const [form] = Form.useForm();
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailModalVisible, setDetailModalVisible] = useState(false);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);

  const handleSearch = async () => {
    try {
      const values = await form.validateFields();
      const params: SearchDiplomaParams = {};

      // Count filled fields
      let filledCount = 0;
      if (values.diplomaNumber) { params.diplomaNumber = values.diplomaNumber; filledCount++; }
      if (values.sequenceNumber) { params.sequenceNumber = values.sequenceNumber; filledCount++; }
      if (values.studentId) { params.studentId = values.studentId; filledCount++; }
      if (values.fullName) { params.fullName = values.fullName; filledCount++; }
      if (values.birthDate) { params.birthDate = values.birthDate.format('YYYY-MM-DD'); filledCount++; }

      if (filledCount < 2) {
        message.error('Vui lòng nhập ít nhất 2 tham số tìm kiếm');
        return;
      }

      setLoading(true);
      const response = await searchDiplomas(params);
      setResults(response.data);
      if (response.data.length === 0) {
        message.info('Không tìm thấy kết quả');
      }
    } catch (error) {
      message.error('Lỗi khi tìm kiếm');
    }
    setLoading(false);
  };

  const handleViewDetail = (result: SearchResult) => {
    setSelectedResult(result);
    setDetailModalVisible(true);
  };

  const columns = [
    {
      title: 'Số vào sổ',
      dataIndex: ['diploma', 'sequenceNumber'],
      key: 'sequenceNumber',
    },
    {
      title: 'Số hiệu văn bằng',
      dataIndex: ['diploma', 'diplomaNumber'],
      key: 'diplomaNumber',
    },
    {
      title: 'Mã SV',
      dataIndex: ['diploma', 'studentId'],
      key: 'studentId',
    },
    {
      title: 'Họ tên',
      dataIndex: ['diploma', 'fullName'],
      key: 'fullName',
    },
    {
      title: 'Ngày sinh',
      dataIndex: ['diploma', 'birthDate'],
      key: 'birthDate',
      render: (text: string) => dayjs(text).format('DD/MM/YYYY'),
    },
    {
      title: 'Sổ văn bằng',
      dataIndex: ['book', 'year'],
      key: 'bookYear',
      render: (year: number) => `Năm ${year}`,
    },
    {
      title: 'Thao tác',
      key: 'action',
      render: (_: any, record: SearchResult) => (
        <Button
          type="link"
          icon={<EyeOutlined />}
          onClick={() => handleViewDetail(record)}
        >
          Chi tiết
        </Button>
      ),
    },
  ];

  return (
    <PageContainer>
      <Card title="Tra cứu văn bằng tốt nghiệp">
        <Form form={form} layout="vertical">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
            <Form.Item name="diplomaNumber" label="Số hiệu văn bằng">
              <Input placeholder="Nhập số hiệu văn bằng" />
            </Form.Item>
            <Form.Item name="sequenceNumber" label="Số vào sổ">
              <Input placeholder="Nhập số vào sổ" />
            </Form.Item>
            <Form.Item name="studentId" label="Mã sinh viên">
              <Input placeholder="Nhập mã sinh viên" />
            </Form.Item>
            <Form.Item name="fullName" label="Họ tên">
              <Input placeholder="Nhập họ tên" />
            </Form.Item>
            <Form.Item name="birthDate" label="Ngày sinh">
              <DatePicker format="DD/MM/YYYY" placeholder="Chọn ngày sinh" />
            </Form.Item>
          </div>
          <Form.Item>
            <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch} loading={loading}>
              Tìm kiếm
            </Button>
          </Form.Item>
        </Form>

        {results.length > 0 && (
          <Table
            columns={columns}
            dataSource={results}
            rowKey={(record) => record.diploma.id}
            loading={loading}
            pagination={false}
          />
        )}
      </Card>

      <Modal
        title="Chi tiết văn bằng và quyết định"
        visible={detailModalVisible}
        onCancel={() => setDetailModalVisible(false)}
        footer={null}
        width={1000}
      >
        {selectedResult && (
          <div>
            <Card title="Thông tin văn bằng" style={{ marginBottom: 16 }}>
              <Descriptions bordered column={2}>
                <Descriptions.Item label="Số vào sổ">{selectedResult.diploma.sequenceNumber}</Descriptions.Item>
                <Descriptions.Item label="Số hiệu văn bằng">{selectedResult.diploma.diplomaNumber}</Descriptions.Item>
                <Descriptions.Item label="Mã sinh viên">{selectedResult.diploma.studentId}</Descriptions.Item>
                <Descriptions.Item label="Họ tên">{selectedResult.diploma.fullName}</Descriptions.Item>
                <Descriptions.Item label="Ngày sinh">{dayjs(selectedResult.diploma.birthDate).format('DD/MM/YYYY')}</Descriptions.Item>
                <Descriptions.Item label="Sổ văn bằng">Năm {selectedResult.book.year}</Descriptions.Item>
                {Object.entries(selectedResult.diploma.additionalFields).map(([key, value]) => (
                  <Descriptions.Item key={key} label={key}>
                    {value}
                  </Descriptions.Item>
                ))}
              </Descriptions>
            </Card>

            <Card title="Thông tin quyết định tốt nghiệp">
              <Descriptions bordered column={2}>
                <Descriptions.Item label="Số QĐ">{selectedResult.decision.decisionNumber}</Descriptions.Item>
                <Descriptions.Item label="Ngày ban hành">{dayjs(selectedResult.decision.issueDate).format('DD/MM/YYYY')}</Descriptions.Item>
                <Descriptions.Item label="Trích yếu" span={2}>{selectedResult.decision.summary}</Descriptions.Item>
              </Descriptions>
            </Card>
          </div>
        )}
      </Modal>
    </PageContainer>
  );
};

export default DiplomaSearch;