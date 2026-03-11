import { useState } from 'react';
import { Table, Button, Input } from 'antd';

const Block = () => {
  const [data, setData] = useState<any[]>([]);
  const [name, setName] = useState('');

  const addBlock = () => {
    const newItem = {
      key: Date.now(),
      name,
    };

    setData([...data, newItem]);
    setName('');
  };

  const columns = [
    { title: 'Tên khối kiến thức', dataIndex: 'name' },
  ];

  return (
    <div>
      <Input
        placeholder="Tên khối kiến thức"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: 300, marginRight: 10 }}
      />

      <Button type="primary" onClick={addBlock}>
        Thêm
      </Button>

      <Table columns={columns} dataSource={data} style={{ marginTop: 20 }} />
    </div>
  );
};

export default Block;