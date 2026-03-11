import { useState } from 'react';
import { Button, Select, InputNumber, Table, message } from 'antd';

const { Option } = Select;

const Exam = () => {

  // ngân hàng câu hỏi mẫu
  const questionBank = [
    { id: 1, subject: 'LTW', block: 'Tổng quan', level: 'Dễ', content: 'Trình bày khái niệm Web?' },
    { id: 2, subject: 'LTW', block: 'Tổng quan', level: 'Trung bình', content: 'HTTP là gì?' },
    { id: 3, subject: 'LTW', block: 'Chuyên sâu', level: 'Khó', content: 'So sánh REST và SOAP' },
    { id: 4, subject: 'LTW', block: 'Chuyên sâu', level: 'Rất khó', content: 'Giải thích CORS' },
    { id: 5, subject: 'CTDL', block: 'Tổng quan', level: 'Dễ', content: 'Stack là gì?' },
  ];

  const [subject, setSubject] = useState('');
  const [easy, setEasy] = useState(0);
  const [medium, setMedium] = useState(0);
  const [hard, setHard] = useState(0);
  const [veryHard, setVeryHard] = useState(0);

  const [exam, setExam] = useState<any[]>([]);

  const getRandom = (arr: any[], num: number) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, num);
  };

  const generateExam = () => {

    const subjectQuestions = questionBank.filter(
      (q) => q.subject === subject
    );

    const easyQ = subjectQuestions.filter(q => q.level === 'Dễ');
    const mediumQ = subjectQuestions.filter(q => q.level === 'Trung bình');
    const hardQ = subjectQuestions.filter(q => q.level === 'Khó');
    const veryHardQ = subjectQuestions.filter(q => q.level === 'Rất khó');

    if (
      easyQ.length < easy ||
      mediumQ.length < medium ||
      hardQ.length < hard ||
      veryHardQ.length < veryHard
    ) {
      message.error('Không đủ câu hỏi để tạo đề!');
      return;
    }

    const examQuestions = [
      ...getRandom(easyQ, easy),
      ...getRandom(mediumQ, medium),
      ...getRandom(hardQ, hard),
      ...getRandom(veryHardQ, veryHard),
    ];

    setExam(examQuestions);
    message.success('Tạo đề thi thành công!');
  };

  const columns = [
    { title: 'ID', dataIndex: 'id' },
    { title: 'Nội dung câu hỏi', dataIndex: 'content' },
    { title: 'Mức độ', dataIndex: 'level' },
    { title: 'Khối kiến thức', dataIndex: 'block' },
  ];

  return (
    <div>

      <h3>Tạo đề thi</h3>

      <div style={{ marginBottom: 20 }}>

        <Select
          placeholder="Chọn môn học"
          style={{ width: 200, marginRight: 10 }}
          onChange={(value) => setSubject(value)}
        >
          <Option value="LTW">Lập trình Web</Option>
          <Option value="CTDL">Cấu trúc dữ liệu</Option>
        </Select>

        <span>Dễ:</span>
        <InputNumber
          min={0}
          onChange={(v) => setEasy(v || 0)}
          style={{ marginRight: 10 }}
        />

        <span>Trung bình:</span>
        <InputNumber
          min={0}
          onChange={(v) => setMedium(v || 0)}
          style={{ marginRight: 10 }}
        />

        <span>Khó:</span>
        <InputNumber
          min={0}
          onChange={(v) => setHard(v || 0)}
          style={{ marginRight: 10 }}
        />

        <span>Rất khó:</span>
        <InputNumber
          min={0}
          onChange={(v) => setVeryHard(v || 0)}
        />

      </div>

      <Button type="primary" onClick={generateExam}>
        Tạo đề thi
      </Button>

      <Table
        columns={columns}
        dataSource={exam}
        rowKey="id"
        style={{ marginTop: 20 }}
      />

    </div>
  );
};

export default Exam;