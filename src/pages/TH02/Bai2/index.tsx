import { Tabs } from 'antd';
import Block from './Block';
import Subject from './Subject';
import Question from './Question';
import Exam from './Exam';

const Bai2 = () => {
  return (
    <Tabs>
      <Tabs.TabPane key="1" tab="Khối kiến thức">
        <Block />
      </Tabs.TabPane>
      <Tabs.TabPane key="2" tab="Môn học">
        <Subject />
      </Tabs.TabPane>
      <Tabs.TabPane key="3" tab="Câu hỏi">
        <Question />
      </Tabs.TabPane>
      <Tabs.TabPane key="4" tab="Tạo đề thi">
        <Exam />
      </Tabs.TabPane>
    </Tabs>
  );
};

export default Bai2;