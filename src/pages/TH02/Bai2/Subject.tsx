import { useState } from 'react';
import { Table, Button, Input } from 'antd';

const Subject = () => {
  const [data, setData] = useState<any[]>([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [credit, setCredit] = useState('');

  const addSubject = () => {
    const newItem = {
      key: Date.now(),
      code,
      name,
      credit,
    };

    setData([...data, newItem]);
  };

  const columns = [
    { title: 'Mã môn', dataIndex: 'code' },
    { title: 'Tên môn', dataIndex: 'name' },
    { title: 'Số tín chỉ', dataIndex: 'credit' },
  ];

  return (
    <div>
      <Input
        placeholder="Mã môn"
        onChange={(e) => setCode(e.target.value)}
        style={{ width: 150, marginRight: 10 }}
      />

      <Input
        placeholder="Tên môn"
        onChange={(e) => setName(e.target.value)}
        style={{ width: 200, marginRight: 10 }}
      />

      <Input
        placeholder="Tín chỉ"
        onChange={(e) => setCredit(e.target.value)}
        style={{ width: 100, marginRight: 10 }}
      />

      <Button type="primary" onClick={addSubject}>
        Thêm
      </Button>

      <Table columns={columns} dataSource={data} style={{ marginTop: 20 }} />
    </div>
  );
};

export default Subject;