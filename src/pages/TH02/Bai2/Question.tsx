import { useState } from 'react';
import { Table, Button, Input, Select } from 'antd';

const { Option } = Select;

const Question = () => {
  const [data, setData] = useState<any[]>([]);
  const [content, setContent] = useState('');
  const [level, setLevel] = useState('');

  const addQuestion = () => {
    const newItem = {
      key: Date.now(),
      content,
      level,
    };

    setData([...data, newItem]);
  };

  const columns = [
    { title: 'Nội dung', dataIndex: 'content' },
    { title: 'Mức độ khó', dataIndex: 'level' },
  ];

  return (
    <div>
      <Input
        placeholder="Nội dung câu hỏi"
        onChange={(e) => setContent(e.target.value)}
        style={{ width: 400, marginRight: 10 }}
      />

      <Select
        placeholder="Mức độ"
        style={{ width: 150, marginRight: 10 }}
        onChange={(value) => setLevel(value)}
      >
        <Option value="Dễ">Dễ</Option>
        <Option value="Trung bình">Trung bình</Option>
        <Option value="Khó">Khó</Option>
        <Option value="Rất khó">Rất khó</Option>
      </Select>

      <Button type="primary" onClick={addQuestion}>
        Thêm
      </Button>

      <Table columns={columns} dataSource={data} style={{ marginTop: 20 }} />
    </div>
  );
};

export default Question;