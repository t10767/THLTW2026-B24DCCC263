import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, InputNumber, Card } from 'antd';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [data, setList] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    setList(getData('employees'));
  }, []);

  const save = (newData: any[]) => {
    setList(newData);
    setData('employees', newData);
  };

  const handleOk = () => {
    form.validateFields().then((v) => {
      const newData = [...data, { id: Date.now(), ...v }];
      save(newData);
      setVisible(false);
    });
  };

  return (
    <Card title="Nhân viên" extra={<Button onClick={() => setVisible(true)}>Thêm</Button>}>
      <Table
        rowKey="id"
        dataSource={data}
        pagination={false}
        columns={[
          { title: 'Tên', dataIndex: 'name' },
          { title: 'Giới hạn/ngày', dataIndex: 'max' },
          { title: 'Giờ làm', dataIndex: 'time' },
        ]}
      />

      <Modal open={visible} onOk={handleOk} onCancel={() => setVisible(false)}>
        <Form form={form}>
          <Form.Item name="name" label="Tên" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="max" label="Số khách/ngày"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="time" label="Giờ làm"><Input /></Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};