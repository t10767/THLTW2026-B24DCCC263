import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Select, List } from 'antd';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [data, setList] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [text, setText] = useState('');
  const [appointmentId, setAppointmentId] = useState();

  useEffect(() => {
    setList(getData('reviews'));
    setAppointments(getData('appointments').filter((i: any) => i.status === 'Hoàn thành'));
  }, []);

  const save = (newData: any[]) => {
    setList(newData);
    setData('reviews', newData);
  };

  const add = () => {
    const appt = appointments.find((a) => a.id === appointmentId);
    if (!appt) return;

    save([...data, { id: Date.now(), text, employee: appt.employee, reply: '' }]);
    setText('');
  };

  const reply = (id: number, r: string) => {
    save(data.map((i) => (i.id === id ? { ...i, reply: r } : i)));
  };

  return (
    <Card title="Đánh giá">
      <Select
        placeholder="Chọn lịch đã hoàn thành"
        style={{ width: 300 }}
        onChange={setAppointmentId}
        options={appointments.map((a) => ({
          value: a.id,
          label: `${a.customer} - ${a.employee}`,
        }))}
      />

      <Input onChange={(e) => setText(e.target.value)} />
      <Button onClick={add}>Gửi</Button>

      <List
        dataSource={data}
        renderItem={(i) => (
          <List.Item>
            <div>
              <b>{i.employee}</b>
              <p>{i.text}</p>

              {i.reply ? (
                <p>Reply: {i.reply}</p>
              ) : (
                <Input.Search onSearch={(v) => reply(i.id, v)} />
              )}
            </div>
          </List.Item>
        )}
      />
    </Card>
  );
};