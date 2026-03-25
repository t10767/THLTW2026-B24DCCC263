import { useState, useEffect } from 'react';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    setList(getData('decisions'));
  }, []);

  const add = () => {
    const newItem = { ...form, id: Date.now(), views: 0 };
    const newList = [...list, newItem];
    setList(newList);
    setData('decisions', newList);
  };

  return (
    <div>
      <h2>Quyết định</h2>
      <input placeholder="Số QĐ" onChange={e => setForm({ ...form, soQD: e.target.value })} />
      <input placeholder="Ngày" onChange={e => setForm({ ...form, date: e.target.value })} />
      <button onClick={add}>Thêm</button>
      <ul>
        {list.map(d => <li key={d.id}>{d.soQD}</li>)}
      </ul>
    </div>
  );
};