import React, { useState } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Card } from 'antd';

export default () => {
  const [data, setData] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  const handleOk = () => {
    form.validateFields().then((v) => {
      setData([...data, { id: Date.now(), ...v }]);
      setVisible(false);
    });
  };

  return (
    <Card title="Dịch vụ" extra={<Button onClick={() => setVisible(true)}>Thêm</Button>}>
      <Table
        rowKey="id"
        bordered
        pagination={false}
        dataSource={data}
        columns={[
          { title: 'Tên', dataIndex: 'name' },
          { title: 'Giá', dataIndex: 'price' },
          { title: 'Thời gian', dataIndex: 'duration' },
        ]}
      />

      <Modal visible={visible} onOk={handleOk} onCancel={() => setVisible(false)}>
        <Form form={form}>
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="price" label="Giá" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="duration" label="Phút" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};