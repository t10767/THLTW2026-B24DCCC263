import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, DatePicker, message, Card } from 'antd';
import { getData, setData } from '@/utils/storage';
import dayjs from 'dayjs';

export default () => {
  const [data, setDataList] = useState<any[]>([]);
  const [employees, setEmployees] = useState<any[]>([]);
  const [visible, setVisible] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    setDataList(getData('appointments'));
    setEmployees(getData('employees'));
  }, []);

  const save = (newData: any[]) => {
    setDataList(newData);
    setData('appointments', newData);
  };

  const handleOk = async () => {
    try {
      const v = await form.validateFields();

      const date = dayjs(v.date).format('YYYY-MM-DD HH:mm');

      // ❗ check trùng
      const conflict = data.some(
        (i) => i.employee === v.employee && i.date === date
      );
      if (conflict) {
        message.error('Trùng lịch!');
        return;
      }

      // ❗ check max/ngày
      const count = data.filter(
        (i) =>
          i.employee === v.employee &&
          i.date?.split(' ')[0] === date.split(' ')[0]
      ).length;

      const emp = employees.find((e) => e.name === v.employee);

      if (emp && emp.max && count >= emp.max) {
        message.error('Nhân viên đã đủ khách trong ngày');
        return;
      }

      const newData = [
        ...data,
        {
          id: Date.now(),
          customer: v.customer,
          employee: v.employee,
          date,
          status: 'Chờ duyệt',
        },
      ];

      save(newData);
      setVisible(false);
      form.resetFields();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Card
      title="Lịch hẹn"
      extra={<Button onClick={() => setVisible(true)}>Đặt lịch</Button>}
    >
      <Table
        rowKey="id"
        dataSource={data}
        pagination={false}
        columns={[
          { title: 'Khách', dataIndex: 'customer' },
          { title: 'Nhân viên', dataIndex: 'employee' },
          { title: 'Thời gian', dataIndex: 'date' },
          { title: 'Trạng thái', dataIndex: 'status' },
        ]}
      />

      <Modal
        open={visible}   // ✅ FIX QUAN TRỌNG
        onOk={handleOk}
        onCancel={() => setVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="customer" label="Khách" rules={[{ required: true }]}>
            <Input />
          </Form.Item>

          <Form.Item name="employee" label="Nhân viên" rules={[{ required: true }]}>
            <Select
              options={employees.map((e) => ({
                value: e.name,
                label: e.name,
              }))}
            />
          </Form.Item>

          <Form.Item name="date" label="Thời gian" rules={[{ required: true }]}>
            <DatePicker showTime style={{ width: '100%' }} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};