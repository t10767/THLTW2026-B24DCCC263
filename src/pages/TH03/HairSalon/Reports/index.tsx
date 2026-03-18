import React, { useEffect, useState } from 'react';
import { Card } from 'antd';
import { getData } from '@/utils/storage';

export default () => {
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    setAppointments(getData('appointments'));
  }, []);

  const total = appointments.length;

  const done = appointments.filter((i) => i.status === 'Hoàn thành').length;

  return (
    <Card title="Báo cáo">
      <p>Tổng lịch: {total}</p>
      <p>Hoàn thành: {done}</p>
    </Card>
  );
};