import { useState, useEffect } from 'react';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [list, setList] = useState<any[]>([]);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    setList(getData('certificates'));
  }, []);

  const add = () => {
    const books = getData('books');
    const book = books[0];
    const soVaoSo = book.currentNumber;

    book.currentNumber++;
    setData('books', books);

    const newItem = { ...form, id: Date.now(), soVaoSo };
    const newList = [...list, newItem];
    setList(newList);
    setData('certificates', newList);
  };

  return (
    <div>
      <h2>Văn bằng</h2>
      <input placeholder="MSV" onChange={e => setForm({ ...form, msv: e.target.value })} />
      <input placeholder="Tên" onChange={e => setForm({ ...form, name: e.target.value })} />
      <button onClick={add}>Thêm</button>
    </div>
  );
};