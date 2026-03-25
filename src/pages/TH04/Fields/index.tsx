import { useState, useEffect } from 'react';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [fields, setFields] = useState<any[]>([]);
  const [name, setName] = useState('');
  const [type, setType] = useState('string');

  useEffect(() => {
    setFields(getData('fields'));
  }, []);

  const add = () => {
    const newList = [...fields, { id: Date.now(), name, type }];
    setFields(newList);
    setData('fields', newList);
  };

  return (
    <div>
      <h2>Cấu hình</h2>
      <input placeholder="Tên" onChange={e => setName(e.target.value)} />
      <select onChange={e => setType(e.target.value)}>
        <option value="string">String</option>
        <option value="number">Number</option>
        <option value="date">Date</option>
      </select>
      <button onClick={add}>Thêm</button>
    </div>
  );
};