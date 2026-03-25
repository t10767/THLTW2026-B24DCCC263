import { useState, useEffect } from 'react';
import { getData, setData } from '@/utils/storage';

export default () => {
  const [books, setBooks] = useState<any[]>([]);
  const [year, setYear] = useState('');

  useEffect(() => {
    setBooks(getData('books'));
  }, []);

  const addBook = () => {
    const newBook = { id: Date.now(), year, currentNumber: 1 };
    const newList = [...books, newBook];
    setBooks(newList);
    setData('books', newList);
  };

  return (
    <div>
      <h2>Sổ văn bằng</h2>
      <input value={year} onChange={(e) => setYear(e.target.value)} placeholder="Năm" />
      <button onClick={addBook}>Thêm</button>
      <ul>
        {books.map(b => <li key={b.id}>{b.year} - STT: {b.currentNumber}</li>)}
      </ul>
    </div>
  );
};